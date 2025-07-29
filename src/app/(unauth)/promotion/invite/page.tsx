'use client'
import React, { useEffect } from 'react'
import './page.scss'
import Directions from './directions'
import InviteDetails from './inviteDetails'
import Rule from './rule'
import { usePathname } from 'next/navigation'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import { useBannerUrl } from '../hooks/useBanner'
import recordEvent from '@/hp/utils/recordEvent'

const FirstDeposit = () => {
  const pathname = usePathname()
  // 活动列表
  const bannerUrl = useBannerUrl(pathname)

  useEffect(() => {
    recordEvent.record('invite')
  }, [])

  return (
    <DetailsLayout bannerUrl={bannerUrl}>
      <div className="invite-layout">
        <Directions />
        <div className="content">
          <InviteDetails />
        </div>
        <Rule />
      </div>
    </DetailsLayout>
  )
}

export default FirstDeposit
