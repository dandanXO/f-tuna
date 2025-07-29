import { useOrderDetailInfiniteQuery } from '@/hp/querys/order'
import { useSearchParams } from 'next/navigation'
import React, { useCallback, useMemo } from 'react'
import styles from '../styles/detail-list.module.scss'
import { useLocale } from '@/hp/component/Locale'
import Image from 'next/image'
import DetailItem from './DetailItem'
import { Spinner } from '@/components/ui/spinner'
import ScrollToTopButton from './ScrollTop'
import InfiniteScrollView, {
  TDataToRowItem,
} from '@/hp/component/InfiniteScrollView'
import { IOrder } from '@/hp/service/order/types'

function DetailList() {
  const t = useLocale()
  const searchParams = useSearchParams()

  const { day, status, gameId } = useMemo(() => {
    return {
      day: Number(searchParams?.get('day')),
      status: Number(searchParams?.get('status')),
      gameId: Number(searchParams?.get('gameId')),
    }
  }, [searchParams])

  return (
    <div className={styles['detail-list']}>
      <ScrollToTopButton>
        <InfiniteScrollView
          infiniteQuery={useOrderDetailInfiniteQuery(day, status, gameId)}
          loadingMoreView={
            <h3>
              <Spinner />
            </h3>
          }
          loadingView={
            <div className={styles['empty']}>
              <Spinner />
            </div>
          }
          noDataView={
            <div className={styles['empty']}>
              <Image
                src="/assets/order/common_empty.svg"
                alt=""
                width={67.5}
                height={75}
              />
              <p>{t('betting.noData')}</p>
            </div>
          }
          dataToRowItem={useCallback<TDataToRowItem<IOrder[], IOrder>>(
            (data) => data?.pages?.flatMap((item) => item?.data?.records) ?? [],
            []
          )}
        >
          {(items) => (
            <ul>
              {items.map(
                (item) =>
                  item && <DetailItem key={item.id} order={item} loading />
              )}
            </ul>
          )}
        </InfiniteScrollView>
      </ScrollToTopButton>
    </div>
  )
}

export default DetailList
