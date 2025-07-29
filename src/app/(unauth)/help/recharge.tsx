'use client'
import styles from './styles/cash.module.scss'
import { cn } from '@/lib/utils'
import React from 'react'
import Step from './compontents/Step'
import { useLocale } from '@/hp/component/Locale'

interface IMenu {
  name: string
  index: number
  file: string
  files: number
}

export default function Recharge() {
  const t = useLocale()
  const [active, setActive] = React.useState(0)
  const menus = [
    {
      name: t('profile.helpCenter.MOMO'),
      index: 0,
      file: 'MOMO',
      files: [1, 2, 3, 4, 5, 6],
    },
    {
      name: t('profile.helpCenter.QRCodeWithdraw'),
      index: 1,
      file: 'BankQR',
      files: [1, 2, 3, 4],
    },
    {
      name: t('profile.helpCenter.BankAccountTransfer'),
      index: 2,
      file: 'BankTransfer',
      files: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    },
  ]
  return (
    <div className={styles['cash-in']}>
      <div className={styles['cash-in-menus']}>
        {menus.map((item) => (
          <div
            key={item.index}
            onClick={() => setActive(item.index)}
            className={cn(
              styles['menu'],
              active === item.index ? styles['menu-active'] : ''
            )}
          >
            {item.name}
          </div>
        ))}
      </div>
      <div className={styles['cash-in-contents']}>
        {menus[active].files.map((item) => (
          <Step
            key={item}
            img={`/assets/help/recharge/${menus[active].file}/step${item}.jpg`}
            stepIndex={item}
          />
        ))}
      </div>
    </div>
  )
}
