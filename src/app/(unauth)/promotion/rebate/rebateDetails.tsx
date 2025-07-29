'use client'
import React, { useMemo } from 'react'
import '../common.scss'
import './index.scss'
import {
  useGetActivityRule,
  useGetRebateActivityConfig,
} from '@/hp/querys/promotion'
import { amountFormatTr } from '@/utils/common'
import { accMul } from '@/utils/accuracy'
import Empty from '@/components/Empty'
import { useLocale } from '@/hp/component/Locale'
import DetailsRule from '@/app/(unauth)/promotion/components/DetailsRule'
import Directions from '@/app/(unauth)/promotion/components/directions'

export enum GameIds {
  Sports = 1, // 体育
  Casino = 2, // 真人
  Chess = 3, // 棋牌
  Slot = 4, // 电子
  Lottery = 5, // 彩票
  ESports = 6, // 电竞
  Fishing = 7, // 捕鱼
  Cockfighting = 8, // 斗鸡
}

const RebateDetails = () => {
  const t = useLocale()

  const { data: initData, isError, isLoading } = useGetRebateActivityConfig()
  const { data, ...rest } = initData || {}

  const tabs = [
    { gameTypeId: GameIds.Sports, title: t('global.sports') },
    { gameTypeId: GameIds.Casino, title: t('global.realPerson') },
    { gameTypeId: GameIds.Slot, title: t('global.electronic') },
    { gameTypeId: GameIds.Chess, title: t('global.cards') },
    { gameTypeId: GameIds.Lottery, title: t('global.lottery') },
    { gameTypeId: GameIds.ESports, title: t('global.gaming') },
    { gameTypeId: GameIds.Fishing, title: t('global.fishing') },
    { gameTypeId: GameIds.Cockfighting, title: t('global.cockfighting') },
  ]

  const maxRebateRulesConfig = data?.reduce((maxConfig, currentConfig) => {
    return currentConfig.rebateActivityRules.length >
      maxConfig.rebateActivityRules.length
      ? currentConfig
      : maxConfig
  }, data[0])

  const { data: ruleData } = useGetActivityRule({ activityType: 1 })
  const ruleTexts = useMemo(() => {
    const { description } = ruleData?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [ruleData?.data[0].description])

  return (
    <div className="promotion-details">
      <Directions />
      {initData ? (
        <div className="rebate-details-table">
          <div className="table-row table-row__header">
            <div className="table-col table-col-first">
              Số tiền đặt cược hợp lệ
            </div>
            {tabs.map((tab) => (
              <div className="table-col" key={tab.gameTypeId}>
                {tab.title}
              </div>
            ))}
          </div>
          {maxRebateRulesConfig.rebateActivityRules.map((rule, ruleIndex) => (
            <div className="table-row" key={ruleIndex}>
              <div className="table-col table-col-first">
                {amountFormatTr(rule.min)}
              </div>
              {tabs.map((tab) => {
                const config = data.find(
                  (config) => config.gameType === tab.gameTypeId
                )
                const rebateRule = config?.rebateActivityRules[ruleIndex]
                return (
                  <div className="table-col" key={tab.gameTypeId}>
                    {rebateRule
                      ? `${accMul(rebateRule.rebateRatio, 100)}%`
                      : '-'}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      ) : (
        <Empty />
      )}
      <DetailsRule
        ruleTexts={ruleTexts}
        title={'CHÍNH SÁCH KHUYẾN MÃI'}
        titleCenter={true}
      />
    </div>
  )
}

export default RebateDetails
