import { IOrder } from '@/hp/service/order/types'
import { amountFilter } from '@/utils/common'
import dayjs from 'dayjs'
import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { generateBetContent, getOrder } from '../utils'
import { useLocale } from '@/hp/component/Locale'
import styles from '../styles/detail-item.module.scss'
import cs from 'classnames'
import Image from 'next/image'
import toast from 'react-hot-toast'

type Props = {
  order: IOrder
  loading: boolean
}

export default function DetailItem({ order, loading }: Props) {
  const searchParams = useSearchParams()
  const { isEarlySettlement, status, badge, moneyLeft, moneyRight, arrow } =
    useMemo(() => {
      return getOrder(order, searchParams!.get('imgURL') ?? '')
    }, [order, searchParams])
  const [isOpen, setIsOpen] = useState(false)
  const t = useLocale()
  const contents = useMemo(() => {
    return generateBetContent(order, t)
  }, [order, t])

  const handleCopy = (order: IOrder) => async () => {
    import('@fenix/sdk').then(async (module) => {
      const copy = module.clipboard.copyTextToClipboard
      await copy(String(order.id))
      toast.success(t('global.copySuccessful'))
    })
  }
  return (
    <li key={order?.id} className={cs(styles['order-item'], styles[status])}>
      <div className={styles['item-t']} onClick={handleCopy(order)}>
        <div className={styles['left']}>
          <div className={styles['copy']}>
            <Image
              src="/assets/order/icon_copy.svg"
              alt=""
              width={20}
              height={20}
            />
          </div>
          <div className={styles['game-name']}>{order?.id}</div>
        </div>
        <div className={styles['badge']}>
          {isEarlySettlement && (
            <div style={{ position: 'relative', top: '-4px' }}>
              {t('betting.earlySettlement')}
            </div>
          )}
          <img src={badge} alt="" />
        </div>
      </div>
      <div className={styles['money']}>
        <div className={styles['wallet']}>
          <Image src={moneyLeft} alt="" width={25} height={25} unoptimized />
        </div>
        <div className={styles['bet-money']}>
          <div className={styles['arrow']}>
            <Image src={arrow} alt="" width={15} height={15} />
          </div>
          <div className={styles['money-detail']}>
            {['win', 'failed'].includes(status) && (
              <div className={cs(styles['win-detail'], styles[status])}>
                <div>
                  <span className={styles['earn-text']}>EARN </span>
                  {amountFilter(order?.settlementProfit)} VND
                </div>
                <div className={styles['base']}>
                  {amountFilter(order?.displayBetAmount)} VND (base)
                </div>
              </div>
            )}
            {['lose'].includes(status) && (
              <div className={cs(styles['win-detail'], styles[status])}>
                <div>
                  <span className={styles['earn-text']}>LOSE </span>
                  {amountFilter(Math.abs(order?.settlementProfit || 0))} VND
                </div>
                <div className={styles['base']}>
                  {amountFilter(order?.displayBetAmount)} VND (base)
                </div>
              </div>
            )}
            {!['win', 'failed', 'lose'].includes(status) && (
              <div className={cs(styles['win-detail'], styles[status])}>
                <div>{amountFilter(order?.displayBetAmount)} VND</div>
                <div className={styles['base']}>bet amount</div>
              </div>
            )}
          </div>
        </div>
        <div className={cs(styles['game-pic'], styles[status])}>
          <Image src={moneyRight} alt="" width={25} height={25} unoptimized />
        </div>
      </div>
      <div className={styles['info']}>
        <div className={styles['game-name']}>{contents?.[0]?.[0]?.content}</div>
        <div className={styles['time']}>
          {dayjs(order?.transactionTime ?? 0).format('YYYY-MM-DD HH:mm:ss')}
        </div>
      </div>
      <div className={styles['drop-down']}>
        <div
          className={cs([
            styles['drop-down-title'],
            {
              'has-padding-right':
                contents.length > 1 || contents?.[0]?.length > 2,
            },
          ])}
          onClick={() => setIsOpen(!isOpen)}
        >
          <div
            className={cs(
              styles['drop-down-title-text'],
              !!contents?.[0]?.[1]?.title ? styles['has-title'] : '',
              contents.length > 1 ? styles['drop-down-title-text-hidden'] : '',
              contents.length > 1 || contents?.[0]?.length > 2
                ? styles['has-padding-right']
                : ''
            )}
          >
            {!!contents?.[0]?.[1]?.title && (
              <div className={styles['title']}>{contents?.[0]?.[1]?.title}</div>
            )}
            <div className={styles['content']}>
              {contents?.[0]?.[1]?.content}
            </div>
          </div>
          {(contents.length > 1 || contents?.[0]?.length > 2) && (
            <div className={styles['arrow']}>
              <Image
                className={isOpen ? styles['rotate-180'] : ''}
                src="/assets/order/icon_arrow_down.svg"
                alt=""
                width={15}
                height={15}
              />
            </div>
          )}
        </div>
        {isOpen && (
          <div
            className={cs(
              styles['drop-down-content'],
              contents.length <= 1 ? styles['has-padding-right'] : ''
            )}
          >
            {contents.length > 1
              ? contents.map((detail) => (
                  <ul key={detail[0]}>
                    {detail.slice(1).map((item) => (
                      <li key={item.key} className={styles['no-padding-right']}>
                        {item?.title && (
                          <div className={styles['title']}>{item?.title}</div>
                        )}
                        <div
                          className={cs(styles['content'], styles[item.key])}
                        >
                          {item?.content}
                        </div>
                      </li>
                    ))}
                  </ul>
                ))
              : contents.map((detail) => (
                  <ul key={detail[0]}>
                    {detail.slice(2).map((item) => (
                      <li key={item.key}>
                        {item?.title && (
                          <div className={styles['title']}>{item?.title}</div>
                        )}
                        <div
                          className={cs(styles['content'], styles[item.key])}
                        >
                          {item?.content}
                        </div>
                      </li>
                    ))}
                  </ul>
                ))}
          </div>
        )}
      </div>
    </li>
  )
}
