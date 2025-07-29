'use client'
import React from 'react'
import './PromoList.scss'
// import { ArrowRight } from 'lucide-react'
// import { PromotionNames } from './type'
import Link from 'next/link'
import { useLocale } from '@/hp/component/Locale'
import { useGetPromotionList } from '@/hp/querys/promotion'
import { Irecords } from '@/hp/service/promotion/types'
import { domainFilter } from '@/utils/common'
import dayjs from 'dayjs'

const PromoList = () => {
  const t = useLocale()
  // 活动列表
  const { data: dataList } = useGetPromotionList()
  const { records } = dataList?.data || {}

  const getTimeDuration = (startTime: number, endTime: number) => {
    const start = new Date(startTime)
    const end = new Date(endTime)

    if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
      const millisecondsPerDay = 24 * 60 * 60 * 1000
      const dayDifference = Math.abs(
        (end.getTime() - start.getTime()) / millisecondsPerDay
      )

      if (dayDifference >= 90) {
        return t('promotion.details.duration')
      } else {
        return `${
          dayjs(startTime).format('DD/MM/YYYY') +
          ' - ' +
          dayjs(endTime).format('DD/MM/YYYY')
        }`
      }
    } else {
      return t('promotion.details.duration')
    }
  }

  const isValidImageUrl = (url: string) => {
    try {
      const parsedUrl = new URL(url)
      return (
        (parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:') &&
        /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(parsedUrl.pathname)
      )
    } catch (e) {
      return false
    }
  }

  // const InviteList = [
  //   {
  //     img: '/promotion/game-invate.png',
  //     title: t('promotion.summary.invateTitle'),
  //     description: t('promotion.details.invateSubTitle'),
  //     url: `/promotion/${PromotionNames.Invite}`,
  //   },
  // ]
  // const PromoListData = [
  //   {
  //     // img: '/promotion/game-panel0.jpg',
  //     // title: t('promotion.summary.firstDepositTitle'),
  //     // description: t('promotion.details.firstDepositSubTitle'),
  //     url: `/promotion/${PromotionNames.FirstDeposit}`,
  //   },
  //   {
  //     // img: '/promotion/game-panel1.jpg',
  //     // title: t('promotion.summary.rebateTitle'),
  //     // description: t('promotion.details.rebateSubTitle'),
  //     url: `/promotion/${PromotionNames.Rebate}`,
  //   },
  //   {
  //     // img: '/promotion/game-panel2.jpg',
  //     // title: t('promotion.summary.shareTheJackpotTitle'),
  //     // description: t('promotion.details.shareTheJackpotSubTitle'),
  //     url: `/promotion/${PromotionNames.ShareTheJackpot}`,
  //   },
  //   {
  //     // img: '/promotion/game-panel4.jpg',
  //     // title: t('promotion.summary.betBonusTitle'),
  //     // description: t('promotion.details.betBonusSubTitle'),
  //     url: `/promotion/${PromotionNames.BetBonus}`,
  //   },
  //   {
  //     // img: '/promotion/game-panel5.jpg',
  //     // title: t('promotion.summary.slotBetBonusTitle'),
  //     // description: t('promotion.details.slotBetBonusSubTitle'),
  //     url: `/promotion/${PromotionNames.SlotBetBonus}`,
  //   },
  //   {
  //     // img: '/promotion/game-panel6.jpg',
  //     // title: 'Sự kiện nhận thưởng Kho báu',
  //     // description: 'Hãy cược ngay để có một phần thưởng',
  //     url: `/promotion/${PromotionNames.EuroCupPreheat}`,
  //   },
  // ]

  return (
    <div className="PromoList">
      {records?.map((item: Irecords) => (
        <Link
          href={`/promotion/${item.bannerUrls[0]?.pcJumpLink}` || ''}
          key={item.id}
          className="PromoItem"
        >
          <div
            className="promoImage"
            style={{
              // backgroundColor: 'gray',
              background: `url(${domainFilter(item?.bannerUrls[0]?.pcBannerUrl || '')}) no-repeat center / 100% 100%`,
            }}
          >
            {isValidImageUrl(item.cornerLogo) && (
              <img src={item.cornerLogo} alt="" className="newIcon" />
            )}
            <div className="detail-box">
              <div className="title">{item.title}</div>
              <div className="description">{item.subTitle}</div>
              <div className="divider"></div>
              <div className="timeDuration">
                {getTimeDuration(item?.startTime, item?.endTime)}
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default PromoList
