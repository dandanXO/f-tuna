'use client'
import styles from './page.module.scss'
import ProgressBlock from '@/app/(auth)/profile/vip/compontents/ProgressBlock'
import GiftBlock from '@/app/(auth)/profile/vip/compontents/GiftBlock'
import Description from '@/app/(auth)/profile/vip/compontents/Description'
import { useVipInfos, useVipInConfigsfos } from '@/hp/controller/vip'
import Pheader from '@/app/(auth)/profile/Pheader'
import React from 'react'

export default function Vip() {
  let { data, refetch } = useVipInfos()
  const vipConfig = useVipInConfigsfos()

  const refreshData = () => {
    refetch()
  }

  return (
    <div className={styles['vip-all']}>
      <Pheader actived="vip" />
      <div className={styles['vip-content']}>
        <ProgressBlock vipData={data} />
        <GiftBlock
          gift={data}
          handClick={refreshData}
          list={vipConfig?.data?.vipInfos}
        />
        <Description description={vipConfig?.data?.description} />
      </div>
    </div>
  )
}
