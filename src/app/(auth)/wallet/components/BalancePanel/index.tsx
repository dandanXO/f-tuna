import Image from 'next/image'
import styles from './style.module.scss'
import { useLocale } from '@/hp/component/Locale'
import { amountFilter } from '@/utils/common'
import { useWithdrawData } from '@/hp/querys/withdraw'
import { useMemo } from 'react'

function BalancePanel() {
  const t = useLocale()

  const { data, refetch, isFetching } = useWithdrawData()

  const limitString = useMemo(() => {
    const dayLimitCount = data?.data?.config?.dayLimitCount || 0
    const withdrawTimes = data?.data?.withdrawTimes || 0
    return `${t('wallet.withdraw.dayLimit')}${withdrawTimes}/${dayLimitCount}`
  }, [data])

  return (
    <div className={styles['balance-panel']}>
      <div className={styles.title}>
        <span>{t('wallet.balancePanel.withdrawBalance')}</span>
      </div>
      <div className={styles.balance}>
        <>
          <span>
            {amountFilter(data?.data.balance)} {data?.data.coin}
          </span>
          <Image
            src="/assets/wallet/icon_refresh.svg"
            alt="icon_refresh.svg"
            width={24}
            height={24}
            className={isFetching ? 'rotating' : ''}
            onClick={() => !isFetching && refetch()}
          />
        </>
      </div>
      <div className={styles['withdraw-limit']}>{limitString}</div>
    </div>
  )
}

export default BalancePanel
