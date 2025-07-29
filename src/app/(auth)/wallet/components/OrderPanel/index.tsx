import React, { useMemo } from 'react'
import styles from './style.module.scss'
import PlaceholderIcon from '@/app/(auth)/wallet/components/PlaceholderIcon'
import BaseCopy from '@/components/BaseCopy'
import { useLocale } from '@/hp/component/Locale'

const OrderPanel = ({
  orderId = '',
  amount,
  type = 'in',
  className = '',
  status,
}: {
  orderId?: string
  amount?: string | number
  type?: 'in' | 'out'
  className?: string
  status?: number
}) => {
  const t = useLocale()

  const statusState = useMemo(() => {
    switch (status) {
      case 0:
        return {
          className: 'process',
          text: t('profile.funding.process'),
        }
      case 1:
        return {
          className: 'success',
          text: t('profile.funding.success'),
        }
      case 2:
        return {
          className: 'fail',
          text: t('profile.funding.fail'),
        }
      default:
        return null
    }
  }, [status, t])

  return (
    <div
      className={`${styles['order-panel']} ${className} ${statusState ? styles[`${statusState?.className}`] : ''}`}
    >
      <div className={styles['order-no']}>
        <BaseCopy value={orderId} />
        <span>Order ID: {orderId}</span>

        {statusState && (
          <span className={`${styles.status}`}>{statusState?.text}</span>
        )}
      </div>
      <div className={styles['order-amount']}>
        <PlaceholderIcon icon="user" />
        <div className={styles.amount}>
          <div className={styles.left}>
            {type === 'out' && <div className={styles.arrow}></div>}
            <div className={styles.line}></div>
          </div>

          <span>{amount} VND</span>

          <div className={styles.right}>
            <div className={styles.line}></div>
            {type === 'in' && <div className={styles.arrow}></div>}
          </div>
        </div>
        <PlaceholderIcon icon="wallet" />
      </div>
    </div>
  )
}

export default OrderPanel
