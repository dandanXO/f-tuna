'use client'
import React, { useEffect, useState } from 'react'
import '../promoDetails.scss'
import SlotBetBonusDetails from './slotBetBonusDetails'
import { useLocale } from '@/hp/component/Locale'
import { useGetSlotBetBonusActivity } from '@/hp/querys/promotion'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { usePathname } from 'next/navigation'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import { useBannerUrl } from '../hooks/useBanner'
import recordEvent from '@/hp/utils/recordEvent'

const SlotBetBonus = () => {
  const t = useLocale()
  const [bonusTotalAmount, setBonusTotalAmount] = useState(0)
  const { user } = useAuthenticate()
  const { data, refetch } = useGetSlotBetBonusActivity(!!user)

  useEffect(() => {
    recordEvent.record('slotBetBonus')
  }, [])
  useEffect(() => {
    if (!!user) {
      setBonusTotalAmount(data?.data.negativeProfit || 0)
    }
  }, [data?.data, user])

  const refresh = () => {
    if (!user) return
    refetch()
  }

  const pathname = usePathname()
  // 活动列表
  const bannerUrl = useBannerUrl(pathname)
  return (
    <DetailsLayout
      isShowAmount={true}
      bannerUrl={bannerUrl}
      bonusTotalAmount={bonusTotalAmount}
      description={`Bạn ${user?.nickName} thân mến, lợi nhuận âm từ trò chơi đánh bạc của bạn ngày hôm qua:`}
      refresh={refresh}
      isLogin={!!user}
    >
      <div className="details-layout">
        <div className="content">
          <SlotBetBonusDetails />
        </div>
      </div>
    </DetailsLayout>
  )
}

export default SlotBetBonus
