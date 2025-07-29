'use client'
import React, { useEffect, useMemo } from 'react'
import dayjs from 'dayjs'
import '../promoDetails.scss'
import './index.scss'
import Directions from '../components/directions'
import { usePathname } from 'next/navigation'
import { useBannerUrl } from '../hooks/useBanner'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import MidAutumnDetail from './midAutumnDetail'
import DetailsRule from '../components/DetailsRule'
import { useGetMidAutumnRule } from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import recordEvent from '@/hp/utils/recordEvent'

const MidAutumnActivity = () => {
  const pathname = usePathname()
  const t = useLocale()
  // 活动列表
  const bannerUrl = useBannerUrl(pathname)
  const { data: rules } = useGetMidAutumnRule()
  const ruleTexts = useMemo(() => {
    const { description } = rules?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [rules?.data[0].description])

  useEffect(() => {
    recordEvent.record('midAutumn')
  }, [])

  return (
    <DetailsLayout bannerUrl={bannerUrl}>
      <div className="details-layout">
        <div className="content">
          <MidAutumnDetail />
        </div>
        <DetailsRule
          ruleTexts={ruleTexts}
          title={'CHÍNH SÁCH KHUYẾN MÃI'}
          titleCenter={true}
        />
      </div>
    </DetailsLayout>
  )
}

export default MidAutumnActivity
