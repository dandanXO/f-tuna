'use client'
import SwpCarousel from '@/app/(auth)/profile/compontents/SwpCarousel'
import { EmblaOptionsType } from 'embla-carousel'
import styles from './styles.module.scss'

const OPTIONS: EmblaOptionsType = {
  loop: true,
}

export default function Right() {
  return (
    <div className={styles['right-swapper']}>
      <SwpCarousel options={OPTIONS} />
    </div>
  )
}
