'use client'
import React from 'react'
import Directions from '../components/directions'
import '../promoDetails.scss'
import ShareTheJackpotDetails from './shareTheJackpotDetails'
import Rule from './rule'
import { useLocale } from '@/hp/component/Locale'
import { usePathname } from 'next/navigation'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import { useBannerUrl } from '../hooks/useBanner'

const ShareTheJackpot = () => {
  const t = useLocale()
  const pathname = usePathname()
  // 活动列表
  const bannerUrl = useBannerUrl(pathname)

  return (
    <DetailsLayout bannerUrl={bannerUrl}>
      <div className="details-layout">
        <Directions />
        <div className="content">
          <ShareTheJackpotDetails />
        </div>
        <Rule />
      </div>
    </DetailsLayout>
  )
}

export default ShareTheJackpot
