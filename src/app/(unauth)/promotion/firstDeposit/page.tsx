'use client'
import React, { useEffect } from 'react'
import '../promoDetails.scss'
import PromotionDeposit from './promotionDeposit'
import Directions from '../components/directions'
import Rule from './rule'
import { useLocale } from '@/hp/component/Locale'
import { usePathname } from 'next/navigation'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import { useBannerUrl } from '../hooks/useBanner'
import recordEvent from '@/hp/utils/recordEvent'

const FirstDeposit = () => {
  const t = useLocale()
  const pathname = usePathname()
  // 活动列表
  const bannerUrl = useBannerUrl(pathname)

  useEffect(() => {
    recordEvent.record('firstDeposit')
  }, [])

  return (
    <DetailsLayout bannerUrl={bannerUrl}>
      <div className="details-layout">
        {/* {!!bannerUrl && (
          <div
            className="banner"
            style={{
              background: `url(${bannerUrl}) no-repeat center /
     100% 100%`,
            }}
          >
          </div>
        )} */}
        {/* 兼容原有活动宽度 */}
        <Directions />
        <div className="content">
          <PromotionDeposit />
        </div>
        <Rule />
      </div>
    </DetailsLayout>
  )
}

export default FirstDeposit
