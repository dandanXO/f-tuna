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
  useGetEuroLeagueProfitConfig,
} from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import { amountFormatTr } from '@/utils/common'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import { IGetEuroLeagueProfitResponse } from '@/hp/service/promotion/types'
import toast from 'react-hot-toast'
import { applyEuroLeagueProfit } from '@/hp/service/promotion'
import { getGamePlatform } from '@/app/(unauth)/promotion/hooks/usePlatform'
import { Button } from '@/components/ui/button'
import { SSRQuery } from '@/hp/controller/homePage'

const EuroLeagueProfit = () => {
  const pathname = usePathname()
  const isLogin = !!localCache.getCache('user')?.userInfo?.token
  const t = useLocale()
  const { user } = useAuthenticate()
  const [configData, setConfigData] = useState<IGetEuroLeagueProfitResponse>()
  const { data: gamesInfos } = SSRQuery.useGameInfos()
  const { data: data, refetch } = useGetEuroLeagueProfitConfig()
  const [effective, setEffective] = useState(false)
  useEffect(() => {
    if (data?.data) {
      setConfigData(data.data)
    } else {
      // Mock data
      // setConfigData({
      //   endTime: Date.now() + 1000000,
      //   gameInfos: Array.from({ length: 1 }, (_, i) => ({
      //     gameId: i + 1,
      //     legueIds: [i + 1, i + 2],
      //   })),
      //   levels: [1, 2, 3],
      //   profitAward: {
      //     award: 100,
      //     id: 1,
      //     negativeProfit: 5000000,
      //     recharge: 20223,
      //     statisticDate: dayjs().format('YYYY-MM-DD'),
      //     status: 2,
      //   },
      //   ruleList: Array.from({ length: 5 }, (_, i) => ({
      //     awardRuleList: Array.from({ length: 3 }, (_, j) => ({
      //       award: 2099999 * (j + 1),
      //       rechargeMax: 599999 * (j + 1),
      //       rechargeMin: 309999 * (j + 1),
      //     })),
      //     profitMax: 2000 * (i + 1),
      //     profitMin: 300 * (i + 1),
      //   })),
      //   startTime: Date.now(),
      // })
    }
  }, [data])

  useEffect(() => {
    const levels = configData?.levels || []
    setEffective(isLogin && levels.includes(user?.vipLevel))
  }, [configData, isLogin, user?.vipLevel])

  const awardRuleList = configData?.ruleList[0]?.awardRuleList || []
  // 活动列表
  const bannerUrl = useBannerUrl(pathname)
  const { data: ruleData } = useGetActivityRule({ activityType: 20 })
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
  const [platformString, setPlatformString] = useState('')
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

  useEffect(() => {
    if (configData?.gameInfos && configData?.gameInfos.length > 0) {
      const gameIds = configData.gameInfos.map((gameInfo) => gameInfo.gameId)
      const platformDesc = getGamePlatform(gameIds, gamesInfos)
      setPlatformString(platformDesc)
    }
  }, [configData?.gameInfos, gamesInfos])

  const onApplyNegProfit = async (id: number) => {
    try {
      setAppleing(true)
      const res = await applyEuroLeagueProfit({ id: id })
      toast.success(t('profile.funding.success'))
    } catch (error) {
      toast.error(t('profile.funding.fail'))
    } finally {
      setAppleing(false)
      refetch()
    }
  }

  const configColumns = [
    {
      value: '', //amountFormatTr(configData?.betAmount),
      label: 'Lợi nhuận âm',
    },
    {
      value: '',
      // (configData?.rewardPercent ? configData?.rewardPercent : '-') + '%',
      label: 'Nạp tiền trong ngày',
    },
    {
      value: '',
      // configData?.rewardLimit && configData?.rewardLimit === -1
      //   ? 'Không giới hạn'
      //   : amountFormatTr(configData?.rewardLimit),
      label: 'Nạp tiền trong ngày',
    },
    {
      value: '', //(configData?.multiple ? configData?.multiple : '-') + ' vòng cược',
      label: 'Nạp tiền trong ngày',
    },
  ]

  const recordColumns = [
    {
      value: 'statisticDate',
      label: 'Lợi nhuận âm',
    },
    {
      value: 'recharge',
      label: 'Nạp tiền trong ngày',
    },
    {
      value: 'award',
      label: 'Tiền thưởng',
    },
    {
      value: 'status',
      label: 'Trạng thái tiền thưởng',
    },
  ]

  const getBtn = (status: number = 0) => {
    switch (status) {
      case 0:
        return {
          text: t('promotion.details.notAchieved'),
          className: 'not-achieved',
        }
      case 1:
        return {
          text: t('promotion.details.reviewing'),
          className: 'reviewing',
        }
      case 2:
        return {
          text: t('promotion.details.claimBonus'),
          className: 'active',
        }
      case 4:
        return {
          text: t('promotion.details.receiving'),
          className: 'achieved',
        }
      case 6:
        return {
          text: t('promotion.details.received'),
          className: 'achieved',
        }
      case 8:
        return {
          text: t('promotion.details.rejected'),
          className: 'rejected',
        }
      case 12:
        return {
          text: t('promotion.details.invalid'),
          className: 'not-achieved',
        }
      case 14:
        return {
          text: `-`,
          className: 'progress',
        }
    }
  }

  const handleApplyClick = () => {
    if (configData && configData.profitAward && configData.profitAward.id) {
      onApplyNegProfit(configData.profitAward.id)
    }
  }

  return (
    <>
      <DetailsLayout bannerUrl={bannerUrl}>
        <div className="details-layout">
          <div className="content">
            <div className="euro-league-profit-detail">
              <Directions
                time={timeString}
                participants={levelText}
                platforms={platformString}
              />
              <div className="profit-configs-table">
                <table>
                  <thead>
                    <tr>
                      <th rowSpan={2}>{configColumns[0].label}</th>
                      <th colSpan={3}>Tiền thưởng</th>
                    </tr>
                    <tr>
                      {configColumns.slice(1).map((col, index) => (
                        <th key={col.label}>
                          {col.label + '≥'}
                          {awardRuleList[index]?.rechargeMin
                            ? ` ${amountFormatTr(awardRuleList[index].rechargeMin)}`
                            : ' 0'}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {configData?.ruleList.map((rule, index) => (
                      <tr key={index}>
                        <td>{amountFormatTr(rule.profitMin)}</td>
                        {awardRuleList.map((headerRule, idx) => {
                          const awardRule = rule.awardRuleList?.find(
                            (ar) => ar.rechargeMin === headerRule.rechargeMin
                          )
                          return (
                            <td key={idx}>
                              {awardRule?.award
                                ? amountFormatTr(awardRule.award)
                                : '-'}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="profit-records-table">
                <table>
                  <thead>
                    <tr>
                      {recordColumns.map((col) => (
                        <th key={col.label}>{col.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {configData?.profitAward && (
                      <tr>
                        <td>{`${amountFormatTr(configData.profitAward.negativeProfit)} - ${dayjs(configData.profitAward.statisticDate).format('YYYY/MM/DD')}`}</td>
                        <td>
                          {amountFormatTr(configData.profitAward.recharge)}
                        </td>
                        <td>{amountFormatTr(configData.profitAward.award)}</td>
                        <td>
                          <Button
                            onClick={() => handleApplyClick()}
                            disabled={configData.profitAward.status !== 2}
                            className={`bonus-btn ${
                              getBtn(configData.profitAward.status)?.className
                            }`}
                          >
                            {getBtn(configData.profitAward.status)?.text}
                          </Button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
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

export default EuroLeagueProfit
