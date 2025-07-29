import { IOrderOrder } from '@/hp/service/order/types'
import React, { MouseEventHandler, useMemo } from 'react'
import { QueryObserverResult, RefetchOptions } from '@tanstack/react-query'
import styles from '../styles/summary.module.scss'
import { amountFilter } from '@/utils/common'
import Image from 'next/image'
import cs from 'classnames'
import { useLocale } from '@/hp/component/Locale'

type Props = {
  order?: IOrderOrder[]
  refresh: (options?: RefetchOptions) => Promise<QueryObserverResult<any>>
  loading: boolean
}

const Summary = ({ order, refresh, loading }: Props) => {
  const t = useLocale()
  const profit = useMemo(() => {
    return order?.reduce((prev, item) => item.profit + prev, 0) || 0
  }, [order])
  const validBetAmount = useMemo(() => {
    return order?.reduce((prev, item) => item.validBetAmount + prev, 0)
  }, [order])

  const moneyClass = useMemo(() => {
    return profit === 0 || loading
      ? styles['equal']
      : profit < 0
        ? styles['lose']
        : styles['win']
  }, [profit, loading])

  return (
    <div className={styles['summary']}>
      <div className={styles['profit']}>
        <span>{t('betting.summary.winlose')}</span>
        <div>
          <span className={moneyClass}>
            {loading ? '--' : amountFilter(profit)} VND
          </span>
          <button onClick={refresh as MouseEventHandler<HTMLButtonElement>}>
            <Image
              className={cs({ [styles.refreshing]: loading })}
              src="/assets/order/Icon_refresh_gray.svg"
              alt={''}
              width={24}
              height={24}
            />
          </button>
        </div>
      </div>
      <div className={styles['valid-bet-amount']}>
        <span>{t('betting.summary.spend')}</span>
        <span>{loading ? '--' : amountFilter(validBetAmount)} VND</span>
      </div>
    </div>
  )
}

export default Summary
