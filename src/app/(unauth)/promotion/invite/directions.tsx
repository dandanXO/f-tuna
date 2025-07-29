'use client'
import { useLocale } from '@/hp/component/Locale'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { useGetReferralRallyConfig } from '@/hp/querys/promotion'
import dayjs from 'dayjs'
import { IReferralRallyConfig } from '@/hp/service/promotion/types'
import { useVipLevel } from '../hooks/useVipLevel'

const Directions = () => {
  // 获取规则获取
  const { data } = useGetReferralRallyConfig()
  // 可参与会员等级
  const [levels, setLevels] = useState(0)
  const [startTime, setStartTime] = useState(' ')
  const [endTime, setEndTime] = useState('')
  // @ts-ignore
  const rulesTable: IReferralRallyConfig = data ? data.data : { levels: [0] }
  const t = useLocale()
  // 奖励规则
  useEffect(() => {
    if (rulesTable) {
      if (rulesTable?.levels) {
        setLevels(rulesTable?.levels[0])
      }
      if (rulesTable?.startTime) {
        setStartTime(dayjs(Number(rulesTable.startTime)).format('DD/MM/YYYY'))
      } else {
        setStartTime('')
      }
      if (rulesTable?.endTime) {
        setEndTime(dayjs(Number(rulesTable.endTime)).format('DD/MM/YYYY'))
      }
    }
  }, [rulesTable])

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(data?.data?.levels || [])

  return (
    <div className="promo-directions">
      <div className="time">
        <Image
          alt="icon"
          src={'/promotion/details/timeSVG.svg'}
          width="20"
          height="20"
        />
        <span>{t('promotion.detailsDesc.time')}</span>
        {startTime && (
          <span>
            {startTime} ~ {endTime}
          </span>
        )}
        {!startTime && (
          <span>{t('promotion.detailsDesc.longTermEffective')}</span>
        )}
      </div>
      <div className="participants">
        <Image
          alt="icon"
          src={'/promotion/details/userSVG.svg'}
          width="20"
          height="20"
        />
        <span>{t('promotion.detailsDesc.howToParticipate')}</span>
        <span>{levelText}</span>
      </div>
      <div className="participants">
        <Image
          alt="icon"
          src={'/promotion/details/blockSVG.svg'}
          width="20"
          height="20"
        />
        <span>{t('promotion.detailsDesc.inviteTitle')}</span>
        <span>{t('promotion.detailsDesc.inviteDec')}</span>
      </div>
    </div>
  )
}

export default Directions
