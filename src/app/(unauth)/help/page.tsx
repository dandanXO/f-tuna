'use client'
import React from 'react'
// @ts-ignore
import styles from './styles/page.module.scss'
// @ts-ignore
import { cn } from '@/lib/utils'
import CashIn from '@/app/(unauth)/help/recharge'
import CashOut from '@/app/(unauth)/help/withdraw'
import Sports from '@/app/(unauth)/help/betRule'
import { useLocale } from '@/hp/component/Locale'
import { useSearchParams } from 'next/navigation'

export default function Help() {
  const t = useLocale()

  const searchParams = useSearchParams()
  const [active, setActive] = React.useState(
    searchParams.get('tab') || 'recharge'
  )
  const buttons = [
    {
      name: t('profile.helpCenter.rechargeTutorial'),
      key: 'recharge',
    },
    {
      name: t('profile.helpCenter.withdrawTutorial'),
      key: 'withdraw',
    },
    {
      name: t('profile.helpCenter.betRule'),
      key: 'betRule',
    },
  ]
  return (
    <div className={styles['help']}>
      <div className={styles['help-title']}>
        <div className={styles['help-title-top']}>
          Kính gửi thành viên, chào mừng bạn đến với trung tâm trợ giúp
        </div>
        <div className={styles['help-title-bottom']}>
          Phục vụ khách hàng tận tình 24/7, chân thành phục vụ bạn
        </div>
      </div>
      <div className={styles['buttons']}>
        {buttons.map((item, index) => (
          <div
            key={index}
            onClick={() => setActive(item.key)}
            className={cn(
              styles['button'],
              styles['button-title'],
              active === item.key ? styles['button-active'] : ''
            )}
          >
            {item.name}
          </div>
        ))}
      </div>
      <div
        className={
          active === 'allrules' ? styles['contents-sports'] : styles['contents']
        }
      >
        {active === 'recharge' && <CashIn />}
        {active === 'withdraw' && <CashOut />}
        {active === 'betRule' && <Sports />}
      </div>
    </div>
  )
}
