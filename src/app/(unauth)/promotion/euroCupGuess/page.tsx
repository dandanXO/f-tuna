'use client'
import React, { useEffect, useState } from 'react'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import Directions from './components/directions'
import ImgButton from './components/ImgButton'
import Rule from './components/rule'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import './page.scss'
import {
  useGetGuessActivityBetDetail,
  useGetGuessingActivityConfig,
  useGetGuessActivityAll,
  useGetUserInfo,
} from '@/hp/querys/promotion'
import { IGuessItem, TeamInfo } from '@/hp/service/promotion/types'
import dayjs from 'dayjs'
import { voteGuess } from '@/hp/service/promotion'
import { usePathname } from 'next/navigation'
import { useVipLevel } from '../hooks/useVipLevel'
import { useBannerUrl } from '../hooks/useBanner'

const teamPicUrl = '/promotion/details/team-ball.png'
const imgs = new Array(24).fill('')
const GuessPage = () => {
  const isLogin = !!localCache.getCache('user')?.userInfo?.token // 假设使用 localCache 存储登录令牌
  let { data: vipInfo } = useGetUserInfo(isLogin)
  // 用户是否能参加活动
  const [effective, setEffective] = useState(false)
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')

  // 选择的队伍-当前可投票的团队号
  const [defaultTeamNum, setDefaultTeamNum] = useState<number>(0)
  // title显示几强标题，不能作用于投票传参
  const [showTeamNum, setShowTeamNum] = useState<string>('')
  const [voteTeamNum, setVoteTeamNum] = useState<number>(0)
  const [canVote, setCanVote] = useState<boolean>(false)
  // 选择的队伍-当前可投票的团队
  const [defaultTeams, setDefaultTeams] = useState<number[]>([])
  // 当前可投票赛季的起始时间
  const [startTimeDefaultTeam, setStartTimeDefaultTeam] = useState<number>()
  const [endTimeDefaultTeam, setEndTimeDefaultTeam] = useState<number>()

  let userLevel = 0

  // 查询竞猜活动配置-所有的配置信息
  const { data: config } = useGetGuessingActivityConfig()
  const [teamList, setTeamList] = useState<TeamInfo[]>([])

  // 查询竞猜活动配置-获取所有球队的投票数
  const { data: allConfig, refetch: refetchAll } = useGetGuessActivityAll()
  // 所有球队的投票数
  const [guessedTeamList, setGuessedTeamList] = useState<IGuessItem[]>([])

  useEffect(() => {
    if (allConfig?.data) {
      const allConfigData = allConfig?.data || []
      setGuessedTeamList(allConfigData)
    }
    setLoading(false)
  }, [allConfig])

  // 竞猜-查询竞猜活动详情
  const { data, refetch } = useGetGuessActivityBetDetail(isLogin)
  // 竞猜活动详情
  const detailData = data?.data || {
    totalBonus: 0,
    ticketCount: 0,
    guessList: [],
  }

  const [loading, setLoading] = useState<boolean>(false)
  // 总投注金额
  const [totalBonus, setTotalBonus] = useState<number>(0)
  // 我的票券
  const [ticketCount, setTicketCount] = useState<number>(0)

  const setTeamNum = (num: number) => {
    // if (num > 16) {
    //   setShowTeamNum('16')
    // } else if (num < 17 && num > 8) {
    //   setShowTeamNum('8')
    // } else if (num < 9 && num > 4) {
    //   setShowTeamNum('4')
    // } else if (num < 5 && num > 1) {
    //   setShowTeamNum('quán quân')
    // }
    const teamNumber = num == 1 ? 'quán quân' : `${num}`
    setShowTeamNum(teamNumber)
    setVoteTeamNum(num)
  }

  // 我的投票信息
  const [myGuessList, setMyGuessList] = useState<IGuessItem[]>([])

  useEffect(() => {
    setTotalBonus(detailData?.totalBonus || 0)
    setTicketCount(detailData?.ticketCount || 0)
    if (Array.isArray(detailData?.guessList) && detailData?.guessList.length) {
      // 我的竞猜
      setMyGuessList(detailData.guessList)
    }
  }, [detailData])

  useEffect(() => {
    const data = config?.data
    if (data?.teamInfos) {
      setTeamList(data?.teamInfos)
    }
    const levels = data?.levels || []
    const thisTime = new Date().getTime()
    const startTime = data?.startTime || 0
    const endTime = data?.endTime || 0
    if (startTime && endTime) {
      setStartTime(dayjs(startTime).format('DD/MM/YYYY'))
      setEndTime(dayjs(endTime).format('DD/MM/YYYY'))
    }

    // 判断当亲啊时间是否在活动时间范围内
    if (thisTime >= Number(startTime) && thisTime <= Number(endTime)) {
      // 包含了等级，才能参与
      if (isLogin) {
        userLevel = vipInfo?.currentVipLevel || 0
        setEffective(levels.includes(userLevel))
      }

      setStartTimeDefaultTeam(startTime)
      setEndTimeDefaultTeam(endTime)
      if (
        thisTime > Number(data?.sixteenStartTime) &&
        thisTime < Number(data?.sixteenEndTime)
      ) {
        setDefaultTeamNum(16)
        setCanVote(data?.sixteenSwitch || false)
        setTeamNum(16)
        // 进入了16强投票时间
        if (data?.sixteenTeams?.length) {
          setDefaultTeams(data.sixteenTeams)
        }
        setStartTimeDefaultTeam(data?.sixteenStartTime)
        setEndTimeDefaultTeam(data?.sixteenEndTime)
      } else if (
        thisTime > Number(data?.eightStartTime) &&
        thisTime < Number(data?.eightEndTime)
      ) {
        setDefaultTeamNum(8)
        setCanVote(data?.eightSwitch || false)
        setTeamNum(8)
        // 进入了8强投票时间
        if (data?.eightTeams?.length) {
          // setTeamNum(data.eightTeams.length)
          setDefaultTeams(data.eightTeams)
        }
        setStartTimeDefaultTeam(data?.eightStartTime)
        setEndTimeDefaultTeam(data?.eightEndTime)
      } else if (
        thisTime > Number(data?.fourStartTime) &&
        thisTime < Number(data?.fourEndTime)
      ) {
        setDefaultTeamNum(4)
        setCanVote(data?.fourSwitch || false)
        setTeamNum(4)
        // 进入了4强投票时间
        if (data?.fourTeams?.length) {
          // setTeamNum(data.fourTeams.length)
          setDefaultTeams(data.fourTeams)
        }
        setStartTimeDefaultTeam(data?.fourStartTime)
        setEndTimeDefaultTeam(data?.fourEndTime)
      } else if (
        thisTime > Number(data?.championStartTime) &&
        thisTime < Number(data?.championEndTime)
      ) {
        setDefaultTeamNum(1)
        setCanVote(data?.championSwitch || false)
        setTeamNum(1)
        // 冠军赛投票
        if (data?.championTeams?.length) {
          // setTeamNum(data.championTeams.length)
          setDefaultTeams(data.championTeams)
        }
        setStartTimeDefaultTeam(data?.championStartTime)
        setEndTimeDefaultTeam(data?.championEndTime)
      }
    }
    setLoading(false)
  }, [config, vipInfo])

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(config?.data?.levels || [])

  /**
   * 选择队伍-投票
   * @param item
   */
  const choseTeam = (item: any) => {
    setLoading(true)
    if (!loading) {
      voteGuess({ guessType: defaultTeamNum, teamId: item.id })
        .then((res) => {
          refetch()
          refetchAll()
        })
        .catch((err) => {
          setTimeout(() => {
            setLoading(false)
          }, 1000)
        })
    }

    // console.log('选择了:', item)
  }
  const pathname = usePathname()
  // 活动列表
  const bannerUrl = useBannerUrl(pathname)

  return (
    <DetailsLayout bannerUrl={bannerUrl}>
      <Directions
        startTime={startTime}
        endTime={endTime}
        vipLevel={levelText}
      />
      {effective && (
        <div className="center-board">
          <div className="center-min">
            <div className="center-title">
              Phần thưởng có sẵn{' '}
              {/* <div className="left-icon">
            <img className="team-icon" src={teamPicUrl} />
          </div>*/}
            </div>
            <div className="center-num">{totalBonus} đ</div>
          </div>
        </div>
      )}

      <div className="content-guess">
        <div className="top-content">
          <div className="left-text">
            <p className="title">Tên chương trình</p>
            <p className="text">
              {`EURO 2024 -Lựa chọn ${showTeamNum} đội tiến vào vòng tiếp theo`}
              {/*{voteTeamNum > 0*/}
              {/*  ? `EURO 2024 -Lựa chọn ${showTeamNum} đội tiến vào vòng tiếp theo`*/}
              {/*  : 'EURO 2024 -Lựa chọn đội tiến vào vòng tiếp theo'}*/}
            </p>
          </div>
          <div className="mind-text">
            <p className="title">Thời gian bình chọn</p>
            <p className="text">
              {voteTeamNum > 0 && canVote
                ? `${dayjs(startTimeDefaultTeam).format('DD/MM/YYYY')}
                -
              ${dayjs(endTimeDefaultTeam).format('DD/MM/YYYY')}`
                : '-'}
            </p>
          </div>
          <div className="right-text">
            <p className="title">Vé của tôi</p>
            <p className="text">{ticketCount}</p>
          </div>
        </div>
        <div className="imgs-item">
          {teamList.map((item, index) => (
            <ImgButton
              key={index}
              myGuessList={myGuessList}
              guessedTeamList={guessedTeamList}
              imgSrc={`/promotion/teams/team${item.id}.svg`}
              teamId={item.id}
              title={item.name}
              effective={
                !!ticketCount &&
                effective &&
                defaultTeams.includes(item.id) &&
                !loading &&
                canVote
              }
              handClick={() => choseTeam(item)}
            />
          ))}
        </div>
      </div>
      <Rule />
    </DetailsLayout>
  )
}

export default GuessPage
