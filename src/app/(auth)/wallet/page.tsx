'use client'
import React, { useState } from 'react'
import styles from './page.module.scss'
import Funding from './Funding'
import BalancePanel from './components/BalancePanel'
import Deposit from './Deposit'
import Withdraw from './Withdraw'
import { useLocale } from '@/hp/component/Locale'
import { usePathname, useSearchParams } from 'next/navigation'
import { useRouter } from 'next/navigation'

function WalletPage() {
  const t = useLocale()

  const router = useRouter()

  const tabs = [
    { title: t('global.deposit'), name: 'deposit' },
    { title: t('global.withdraw'), name: 'withdraw' },
  ]

  const searchParams = useSearchParams()
  const pathname = usePathname()

  const [activeTab, setActiveTab] = useState(
    searchParams.get('tab') || 'deposit'
  )

  const setTab = (tab: string) => {
    setActiveTab(tab)
    router.replace(`${pathname}?tab=${tab}`)
  }

  return (
    <div className={styles.wallet}>
      <BalancePanel />

      <div className={styles.content}>
        {/* 资金明细 */}
        <div className={styles.card}>
          <Funding />
        </div>

        {/* 充值 / 提现 */}
        <div className={`${styles.card} ${styles['actions-wrap']}`}>
          <div className={styles.tabs}>
            <div
              className={`${styles['tab-background']} ${activeTab === 'withdraw' ? styles['translate-right'] : ''}`}
            ></div>
            {tabs.map((tab) => (
              <div
                key={tab.name}
                className={`${styles['tab-item']} ${tab.name === activeTab ? styles.active : ''}`}
                onClick={() => setTab(tab.name)}
              >
                {tab.title}
              </div>
            ))}
          </div>

          <div className={styles['action-content']}>
            {activeTab === 'deposit' ? <Deposit /> : <Withdraw />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalletPage
