import * as React from 'react'
import Image from 'next/image'
import styles from './styles/giftItem.module.scss'
import { Button } from '@/components/ui/button'
import { IActivity, Status } from '@/hp/service/vip/type'
import { fortmatNumberWithUnits } from '@/utils/common'
import { useLocale } from '@/hp/component/Locale'
export interface GiftProps {
  img: string
  title: string
  multistage: boolean
  item?: IActivity | undefined
  itemNum?: number
  onClick?: (validate: any) => void
}

const statusToMessageKey: { [key in Status]: string } = {
  [Status.Await]: 'vip.detail.await',
  [Status.JoinAtOnce]: 'vip.detail.joinAtOnce',
  [Status.Claiming]: 'vip.detail.claiming',
  [Status.Claimed]: 'vip.detail.claimed',
  [Status.BecameInvalid]: 'vip.detail.becameInvalid',
}

const GiftItem = ({
  img,
  item,
  multistage,
  itemNum,
  title,
  onClick,
}: GiftProps) => {
  const t = useLocale()
  const choseItem = () => {
    if (onClick && item?.bonus && item?.status === 2) {
      onClick(item?.activityId)
    }
  }

  const getMessage = (status: Status | undefined): string => {
    if (status) {
      const key = statusToMessageKey[status]
      return t(key)
    }
    return t('vip.detail.await')
  }

  return (
    <React.Fragment>
      <div className={styles['gift-item']}>
        <div className={styles['item-img']}>
          <Image
            alt="gift-icon"
            fill
            src={`/assets/profile/gifts/gift-${img}.svg`}
          />
        </div>
        {multistage ? (
          <div className={styles['item-num']}>
            {item?.bonus
              ? fortmatNumberWithUnits(item.bonus, { precision: 1 })
              : '0'}
            &nbsp;
          </div>
        ) : (
          <div>{itemNum ? t('vip.detail.has') : t('vip.detail.hasnot')}</div>
        )}

        <div className={styles['item-title']}>{title}&nbsp;</div>
        {multistage ? (
          <Button
            className={
              item?.bonus && item?.status === 2
                ? styles['item-but']
                : styles['item-but-desable']
            }
            variant={
              item?.bonus && item?.status === 2 ? 'outline' : 'secondary'
            }
            onClick={() => choseItem()}
          >
            {getMessage(item?.status)}
          </Button>
        ) : (
          <Button className={styles['item-but-desable']} variant="secondary">
            {itemNum ? t('vip.detail.claimedOther') : t('vip.detail.await')}
          </Button>
        )}
      </div>
    </React.Fragment>
  )
}

export default GiftItem
