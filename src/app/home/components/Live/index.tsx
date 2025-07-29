'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import dayjs from 'dayjs'
import FlvPlugin from 'xgplayer-flv'
import HlsPlugin from 'xgplayer-hls'
import Player, { I18N } from 'xgplayer'
import {
  LiveMatch,
  LiveMatchResponse,
  NotStartedMatch,
} from '@/hp/service/live/type'
import { cn } from '@/lib/utils'
import 'xgplayer/dist/index.min.css'
import styles from './styles.module.scss'
import { useLocale } from '@/hp/component/Locale'
import VN from './vi-vn.json'
import Cookies from 'js-cookie'

type PlayerPlugin = typeof FlvPlugin | typeof HlsPlugin | null
let player: Player | null = null
let playerPlugin: PlayerPlugin = null

/* 只要支持flv,那么就播放flv流*/
/* 如果不支持flv,但是原生支持hls，那么就不使用HLSPlugin*/

I18N.use(VN)

const initPlayer = async (url: string, playerPlugin: PlayerPlugin) => {
  // 先销毁其他播放器
  if (player) {
    player?.off('ended', () => {}) // 移除事件监听器
    player?.destroy()
    player = null // 添加这一行
  }
  player = new Player({
    id: 'mse',
    isLive: true,
    hasAudio: true,
    cors: true,
    url,
    plugins: [playerPlugin].filter((plugin) => !!plugin),
    ...(Cookies.get('lang') !== 'zh-CN' && { lang: 'vn' }), // 如果不是中文，就使用越南文
    ...(playerPlugin === FlvPlugin && {
      flv: {
        retryCount: 1,
        retryDelay: 1000,
        loadTimeout: 10000,
        fetchOptions: {
          mode: 'cors',
        },
      },
    }),
    ...(playerPlugin === HlsPlugin && {
      hls: {
        retryCount: 1,
        retryDelay: 1000,
        loadTimeout: 10000,
        fetchOptions: {
          mode: 'cors',
        },
      },
    }),
    height: '80',
    width: '80',
    autoplay: false,
    //内存不足解决参考 https://juejin.cn/post/7012078116352819231
    autoCleanupSourceBuffer: true,
    autoCleanupMinBackwardDuration: 60,
    playbackRate: undefined,
    lang: 'en',
    i18n: [
      {
        LANG: 'en',
        // TEXT: {
        //   PLAY_TIPS: 'chơi',
        //   PAUSE_TIPS: 'tạm ngừng',
        // },
      },
    ],
  })
  player.on('ended', () => {
    // 在视频播放结束时重新初始化播放器
    initPlayer(url, playerPlugin)
  })
}

const LiveVideo = ({ liveMatch }: { liveMatch?: LiveMatchResponse }) => {
  const [currentLiveVideo, setCurrentLiveVideo] = useState<string>('')
  const [liveList, setLiveList] = useState<LiveMatch[]>([])
  const t = useLocale()
  // 如果不支持flv,那么就要修改matchVideoUrl的值为m3u8SD

  useEffect(() => {
    const mediaSupport = {
      isFlvPluginSupported: FlvPlugin.isSupported(),
      isNativeHlsSupported: !!document
        .createElement('video')
        .canPlayType('application/vnd.apple.mpegurl'),
      isHlsPluginSupported: HlsPlugin.isSupported(),
    }
    if (mediaSupport.isFlvPluginSupported) {
      playerPlugin = FlvPlugin
    } else if (mediaSupport.isHlsPluginSupported) {
      playerPlugin = HlsPlugin
    }

    if (liveMatch && liveMatch.liveMatch && liveMatch.liveMatch.length > 0) {
      if (playerPlugin !== FlvPlugin) {
        liveMatch.liveMatch.forEach((item) => {
          if (item.matchVideoUrl) {
            item.matchVideoUrl = item.matchVideo.m3u8SD
          }
        })
      }
      const liveMatchListWithVideo = liveMatch.liveMatch
        .filter((v) => v.matchVideoUrl)
        .map((item) => ({
          url: item.matchVideoUrl,
          controller: new AbortController(),
        }))
      const liveMatchListWithVideoUrl = liveMatch.liveMatch.filter(
        (v) => v.matchVideoUrl
      )
      if (liveMatchListWithVideo.length === 0) return
      const fetchUrls = liveMatchListWithVideo.map(({ url, controller }) =>
        /* fetch(`/api/liveStream?url=${encodeURIComponent(url as string)}`, {
            signal: controller.signal,
          }) */
        fetch(`/api/liveStream?url=${encodeURIComponent(url as string)}`, {
          signal: controller.signal,
        })
      )
      Promise.allSettled(fetchUrls).then((results) => {
        //    遍历结果，找到第一个成功的请求
        results.forEach((_result, index) => {
          liveMatchListWithVideo[index].controller.abort()
        })
        const successfulResponses = results.filter(
          //@ts-ignore
          (result) => result.status === 'fulfilled' && result?.value?.ok
        )
        const newLiveList = liveMatchListWithVideoUrl.filter(
          (_, index) =>
            //@ts-ignore
            results[index]?.value?.ok && results[index].status === 'fulfilled'
        )
        if (successfulResponses.length > 0) {
          //@ts-ignore
          initPlayer(successfulResponses[0]?.value?.url, playerPlugin)
          setLiveList(newLiveList)
          setCurrentLiveVideo(newLiveList[0].matchId)
        }
      })
      return () => {
        player?.off('ended', () => {}) // 移除事件监听器
        player?.destroy()
        player = null // 添加这一行
      }
    }
  }, [liveMatch])

  if (!liveMatch) return null
  const hasLiveMatch = liveList.length > 0
  const hasNotStartedMatchList =
    liveMatch.notStartedMatch && liveMatch.notStartedMatch.length > 0

  const firstNotStartedMatch = hasNotStartedMatchList
    ? liveMatch.notStartedMatch[0]
    : null

  const handleClick = (link: string, id: string) => {
    const url = encodeURIComponent(link)
    player?.switchURL(`/api/liveStream?url=${url}`)
    setCurrentLiveVideo(id)
  }

  return (
    <div className={styles['live-container']}>
      <>
        <div
          style={{
            display: liveList.length > 0 ? 'block' : 'none',
            width: '100%',
            height: '100%',
          }}
        >
          <div className={styles['live-content']}>
            <div className={styles['video']}>
              <div className={styles['video-title']}>
                <Image
                  src="/assets/home/video/play-circle.svg"
                  alt=""
                  width={24}
                  height={24}
                />
                Trực tiếp thể thao
              </div>
              <div id="mse" className={styles['liveStyle']}></div>
            </div>
            <div className={styles['live-list-content']}>
              {hasLiveMatch && (
                <LiveList
                  liveList={liveList}
                  handleClick={handleClick}
                  currentLiveVideo={currentLiveVideo}
                />
              )}
            </div>
          </div>
        </div>

        <div
          style={{
            display: liveList.length <= 0 ? 'block' : 'none',
            width: '100%',
            height: '100%',
          }}
        >
          <div className={styles['live-content']}>
            <div className={styles['video']}>
              <div className={styles['video-title']}>
                <Image
                  src="/assets/home/video/play-circle.svg"
                  alt=""
                  width={24}
                  height={24}
                />
                Trực tiếp thể thao
              </div>
              <div className={styles['un-live-frame']}>
                {firstNotStartedMatch ? (
                  <>
                    <div className={styles['un-live-frame-title']}>
                      - {t('home.live.unstart')} -
                    </div>
                    <div className={styles['un-live-frame-date']}>
                      {dayjs(firstNotStartedMatch.matchBeginTime).format(
                        'DD-MM-YYYY'
                      )}
                    </div>
                    <div className={styles['un-live-frame-box']}>
                      <p className="text-2xl">
                        {firstNotStartedMatch.leagueName}
                      </p>
                      <span>
                        <span className="text-base">
                          {firstNotStartedMatch.homeTeam.teamName}
                        </span>
                        <span className="text-lg ml-2 mr-2">VS</span>
                        <span className="text-base">
                          {firstNotStartedMatch.awayTeam.teamName}
                        </span>
                      </span>
                    </div>
                  </>
                ) : (
                  <div className={styles['un-live-frame-title']}>
                    - {t('home.live.unstart')} -
                  </div>
                )}
              </div>
            </div>

            <div className={styles['live-list-content']}>
              {hasNotStartedMatchList && (
                <UnLiveList unliveList={liveMatch.notStartedMatch} />
              )}
            </div>
          </div>
        </div>
      </>
    </div>
  )
}

const LiveIconComponent = () => (
  <div className={styles['currentLive-icon-box']}>
    <div className={styles['currentLive-icon-outside']}>
      <div className={styles['currentLive-icon-Inside']}></div>
    </div>
  </div>
)

const LiveList = ({
  liveList,
  handleClick,
  currentLiveVideo,
}: {
  liveList: LiveMatch[]
  handleClick: (link: string, id: string) => void
  currentLiveVideo: string
}) => {
  const t = useLocale()
  return (
    <>
      <div className={styles['list-title']}>
        {/* <div className={styles['dot']} />
        <div>{t('home.live.match')}</div> */}
        <Image
          src="/assets/home/video/sparkles.svg"
          alt=""
          width={24}
          height={24}
        />
        Trận đấu thể thao nổi bật
      </div>
      {liveList.map((match, index) => (
        <div
          onClick={() =>
            match.matchVideoUrl &&
            handleClick(match.matchVideoUrl, match.matchId)
          }
          className={cn(
            styles['list-Item'],
            currentLiveVideo === String(match.matchId)
              ? styles['activeLive']
              : ''
          )}
          key={index}
        >
          {/*{currentLiveVideo === String(match.matchId) && <LiveIconComponent />}*/}
          {currentLiveVideo === String(match.matchId) && (
            <Image
              src="/assets/home/video/live-icon.svg"
              alt="live"
              width={27}
              height={30}
              className={styles['live-icon']}
            />
          )}
          <div className={styles['left-img']}>
            <img src={match.leaguePicUrl} alt="league" />
          </div>

          <div className={styles['right']}>
            <div className={styles['text']}>
              <Image
                src={`/assets/order/game-logo/${match.sportCode}${
                  currentLiveVideo === String(match.matchId) ? '' : '-1'
                }.png`}
                alt="sport logo"
                width={20}
                height={20}
                className="sport-icon"
              />
              {match.leagueName}
            </div>
            <div className={styles['sub-text']}>
              {match.homeTeam.teamName} VS {match.awayTeam.teamName}
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

const UnLiveList = ({ unliveList }: { unliveList: NotStartedMatch[] }) => {
  const t = useLocale()
  return (
    <>
      <div className={styles['list-title']}>
        {/* <div className={styles['line']} />
        <div>{t('home.live.nomatch')}</div> */}
        <Image
          src="/assets/home/video/sparkles.svg"
          alt=""
          width={24}
          height={24}
        />
        Trận đấu thể thao nổi bật
      </div>
      {unliveList.map((match, index) => (
        <div className={styles['list-Item']} key={index}>
          {/*<Image*/}
          {/*  src="/assets/home/video/live-icon.svg"*/}
          {/*  alt="live"*/}
          {/*  width={27}*/}
          {/*  height={30}*/}
          {/*  className={styles['live-icon']}*/}
          {/*/>*/}
          <div className={styles['left-img']}>
            <img src={match.leaguePicUrl} alt="league" />
          </div>

          <div className={styles['right']}>
            <div className={styles['text']}>
              <Image
                src={`/assets/order/game-logo/${match.sportCode}-1.png`}
                alt="sport logo"
                width={20}
                height={20}
                className="sport-icon"
              />
              {match.leagueName}
            </div>
            <div className={styles['sub-text']}>
              {match.homeTeam.teamName} VS {match.awayTeam.teamName}
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export default LiveVideo
