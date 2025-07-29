'use client'
import React, { useMemo, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import '../promoDetails.scss'
import './page.scss'
import Directions from '@/app/(unauth)/promotion/components/directions'
import { useVipLevel } from '@/app/(unauth)/promotion/hooks/useVipLevel'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { usePathname } from 'next/navigation'
import { useBannerUrl } from '../hooks/useBanner'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import DetailsRule from '../components/DetailsRule'
import {
  useGetActivityRule,
  useGetBetCompensationConfig,
} from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import { amountFormatTr } from '@/utils/common'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import { IGetBetCompensationResponse } from '@/hp/service/promotion/types'
import toast from 'react-hot-toast'
import { applyBetCompensation } from '@/hp/service/promotion'
import { SSRQuery } from '@/hp/controller/homePage'
import { IGameInfo } from '@/hp/service/game/types'

const BetCompensation = () => {
  const pathname = usePathname()
  const isLogin = !!localCache.getCache('user')?.userInfo?.token
  const t = useLocale()
  const { user } = useAuthenticate()
  const [configData, setConfigData] = useState<IGetBetCompensationResponse>()
  const { data: gamesInfos } = SSRQuery.useGameInfos()
  const { data: data, refetch } = useGetBetCompensationConfig()
  const [effective, setEffective] = useState(false)
  const [gameCodeName, setGameCodeName] = useState('')
  useEffect(() => {
    setConfigData(data?.data || null)
  }, [data])

  useEffect(() => {
    const levels = configData?.levels || []
    setEffective(
      isLogin &&
        levels.includes(user?.vipLevel) &&
        (configData?.availJoin || false)
    )
  }, [configData, isLogin, user?.vipLevel])

  // 活动列表
  const bannerUrl = useBannerUrl(pathname)

  useEffect(() => {
    if (configData?.availGames && gamesInfos) {
      const game = gamesInfos?.find((game) => game.id === 1)
      if (
        game &&
        game.gameInfos &&
        configData.availGames.length >= game.gameInfos.length
      ) {
        setGameCodeName('')
      } else {
        const gameCodes = configData.availGames.map((gameId) =>
          getGameCodePrefix(gameId, game)
        )
        setGameCodeName(gameCodes.filter((code) => code).join('、'))
      }
    }
  }, [configData?.availGames, gamesInfos])

  const getGameCodePrefix = (gameId: number, game: any): string => {
    // const game = gamesInfos?.find((game) => game.id === 1)
    if (game && game.gameInfos) {
      const gameInfo = game.gameInfos.find((info) => info.id === gameId)
      if (gameInfo && gameInfo.code) {
        return gameInfo.code.split('_')[0]
      }
    }
    return ''
  }

  const { data: ruleData } = useGetActivityRule({ activityType: 18 })
  const ruleTexts = useMemo(() => {
    const { description } = ruleData?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [ruleData?.data[0].description])

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(configData?.levels || [])
  const [timeString, setTimeString] = useState('-')
  const [appleing, setAppleing] = useState(false)
  useEffect(() => {
    if (configData?.startTime && configData?.endTime) {
      setTimeString(
        dayjs(configData?.startTime).format('DD/MM/YYYY') +
          ' - ' +
          dayjs(configData?.endTime).format('DD/MM/YYYY')
      )
    } else {
      setTimeString('-')
    }
  }, [configData?.endTime, configData?.startTime])

  const onApplyCompensation = async () => {
    try {
      setAppleing(true)
      const res = await applyBetCompensation()
      toast.success(t('profile.funding.success'))
    } catch (error) {
      toast.error(t('profile.funding.fail'))
    } finally {
      setAppleing(false)
      refetch()
    }
  }

  const compensationColumns = [
    {
      value: amountFormatTr(configData?.betAmount),
      label: 'Số tiền cược hợp lệ đơn đầu',
    },
    {
      value:
        (configData?.rewardPercent ? configData?.rewardPercent : '-') + '%',
      label: 'Tỷ lệ bảo hiểm',
    },
    {
      value:
        configData?.rewardLimit && configData?.rewardLimit === -1
          ? 'Không giới hạn'
          : amountFormatTr(configData?.rewardLimit),
      label: 'Hạn mức bảo hiểm',
    },
    {
      value: (configData?.multiple ? configData?.multiple : '-') + ' vòng cược',
      label: 'Vòng cược',
    },
  ]

  const handleJoinClick = () => {
    if (!configData?.joined) {
      onApplyCompensation()
    }
  }

  return (
    <>
      <DetailsLayout bannerUrl={bannerUrl}>
        <div className="details-layout">
          <div className="content">
            <div className="bet-compensation-detail">
              <Directions
                time={timeString}
                participants={levelText}
                platforms={gameCodeName}
              />
              <div className="compensation-table">
                <table>
                  <thead>
                    <tr>
                      {compensationColumns.map((col) => (
                        <th key={col.label}>{col.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {compensationColumns.map((col) => (
                        <td key={col.label}>{col.value}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                {!configData?.joined && (
                  <button
                    className="btn-apply"
                    onClick={handleJoinClick}
                    disabled={!effective || appleing}
                  >
                    ĐĂNG KÝ THAM GIA
                    <img src="/promotion/icon_arrow_in.svg" />
                  </button>
                )}
              </div>
            </div>
          </div>
          <DetailsRule
            ruleTexts={ruleTexts}
            title={'CHÍNH SÁCH KHUYẾN MÃI'}
            titleCenter={true}
          />
        </div>
      </DetailsLayout>
    </>
  )
}

export default BetCompensation
