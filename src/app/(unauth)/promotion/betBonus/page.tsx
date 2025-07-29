'use client'
import React, { useEffect, useState } from 'react'
import Directions from '../components/directions'
import '../promoDetails.scss'
import BetBonusDetails from './betBonusDetails'
import { useLocale } from '@/hp/component/Locale'
import { useGetBetBonusActivity } from '@/hp/querys/promotion'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { usePathname } from 'next/navigation'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import { useBannerUrl } from '../hooks/useBanner'
import recordEvent from '@/hp/utils/recordEvent'
import Rule from '@/app/(unauth)/promotion/betBonus/rule'

const BetBonus = () => {
  const t = useLocale()
  const [bonusTotalAmount, setBonusTotalAmount] = useState(0)
  const { user } = useAuthenticate()
  const { data, refetch } = useGetBetBonusActivity({
    queryKey: ['promotion', 'getBetBonusActivity'],
    enabled: !!user,
  })

  useEffect(() => {
    recordEvent.record('betBonus')
  }, [])
  useEffect(() => {
    if (!!user) {
      setBonusTotalAmount(data?.data.validBetAmount || 0)
    }
  }, [data?.data, user])

  const refresh = () => {
    if (!!!user) return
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
      description={`Bạn ${user?.nickName} thân mến, Tổng số tiền đặt cược của bạn tuần trước là:`}
      refresh={refresh}
      isLogin={!!user}
    >
      <div className="details-layout">
        <Directions />
        <div className="content">
          <BetBonusDetails />
        </div>
        <Rule />
      </div>
    </DetailsLayout>
  )
}

export default BetBonus
