'use client'
import React from 'react'
import { useRouter } from 'next/navigation'
import TopBanner from '@/app/(auth)/profile/compontents/TopBanner'
import ButtonNavigation, {
  IButton,
} from '@/app/(auth)/profile/compontents/ButtonNavigation'
import styles from './styles/page.module.scss'

export interface ActivedProps {
  actived: string
}

const Profile = ({ actived = 'message' }: ActivedProps) => {
  const router = useRouter()
  const choseItem = (item: IButton): void => {
    return router.push(item.path)
  }

  return (
    <div className={styles['profile-header']}>
      <TopBanner />
      <ButtonNavigation actived={actived} choseItem={choseItem} />
    </div>
  )
}

export default Profile
