'use client'
import styles from './styles.module.scss'
import Left from '@/app/(auth)/profile/compontents/TopBanner/Left'
import Right from '@/app/(auth)/profile/compontents/TopBanner/Right'
export default function Banner() {
  return (
    <div className={styles['settings-banner']}>
      <div className={styles['settings-info']}>
        <Left />
      </div>
      <div className={styles['settings-sw']}>
        <Right />
      </div>
    </div>
  )
}
