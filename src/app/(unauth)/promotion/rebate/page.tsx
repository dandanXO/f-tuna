'use client'
import React, { useEffect } from 'react'
import '../promoDetails.scss'
import RebateDetails from './rebateDetails'
import { useLocale } from '@/hp/component/Locale'
import { usePathname } from 'next/navigation'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import { useBannerUrl } from '../hooks/useBanner'
import recordEvent from '@/hp/utils/recordEvent'

const Rebate = () => {
  const t = useLocale()
  const pathname = usePathname()

  useEffect(() => {
    recordEvent.record('rebate')
  }, [])

  // 活动列表
  const bannerUrl = useBannerUrl(pathname)
  return (
    <DetailsLayout bannerUrl={bannerUrl}>
      <div className="details-layout">
        <div className="content">
          <RebateDetails />
        </div>
        {/*<Rule />*/}
      </div>
    </DetailsLayout>
  )
}

export default Rebate
