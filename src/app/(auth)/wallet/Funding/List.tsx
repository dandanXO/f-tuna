import { IFundingOrders } from '@/hp/service/funding/types'
import { useLocale } from '@/hp/component/Locale'
import { useGetOrderType } from '@/app/(auth)/wallet/hooks/useGetOrderType'
import styles from '@/app/(auth)/wallet/Funding/style.module.scss'
import ScrollToTopButton from '@/app/(auth)/order/components/ScrollTop'
import InfiniteScrollView, {
  TDataToRowItem,
} from '@/hp/component/InfiniteScrollView'
import { useFundingListInfiniteQuery, FundingStatus } from '@/hp/querys/funding'
import { Spinner } from '@/components/ui/spinner'
import Empty from '@/app/(auth)/wallet/components/Empty'
import React, { useCallback } from 'react'
import { amountFilter } from '@/utils/common'
import dayjs from 'dayjs'

const labelFromChangeType = (changeType: number) => {
  switch (changeType) {
    case 0:
      return '+'
    case 1:
      return '-'
    default:
      return ''
  }
}

const classFromChangeType = (changeType: number) => {
  switch (changeType) {
    case 0:
      return 'add'
    case 1:
      return 'reduce'
    default:
      return ''
  }
}

const List = ({
  type,
  time,
  onOpenDetails,
}: {
  type: number
  time: number
  onOpenDetails: (item: IFundingOrders) => void
}) => {
  const t = useLocale()

  const { getOrderType } = useGetOrderType()

  return (
    <div className={styles.list}>
      <ScrollToTopButton>
        <InfiniteScrollView
          infiniteQuery={useFundingListInfiniteQuery(type, time)}
          loadingMoreView={
            <div className="text-center">
              <Spinner />
            </div>
          }
          loadingView={
            <div className="flex flex-col justify-center items-center h-12">
              <Spinner />
            </div>
          }
          noDataView={
            <Empty>
              <p>{t('global.noData')}</p>
            </Empty>
          }
          dataToRowItem={useCallback<
            TDataToRowItem<IFundingOrders[], IFundingOrders>
          >(
            (data) => data?.pages?.flatMap((item) => item?.data?.records) ?? [],
            []
          )}
        >
          {(items) => (
            <ul>
              {items.map((item) => (
                <div
                  key={item.createTime}
                  onClick={() => onOpenDetails(item)}
                  className={`${styles.item} ${item.status === FundingStatus.Failure ? styles.highlight : ''}`}
                >
                  <div className={styles.left}>
                    <span
                      className={`${styles['icon-type']} ${styles[classFromChangeType(item.changeType)]}`}
                    >
                      {labelFromChangeType(item.changeType)}
                    </span>
                    <span className={styles.amount}>
                      {amountFilter(item.amount ?? 0, { absoult: true })}{' '}
                      {item.coin}
                    </span>
                  </div>
                  <div className={styles.right}>
                    <div className={styles.rightContent}>
                      <span className={styles.status}>
                        {getOrderType(item.type)}
                      </span>
                      <span className={styles.time}>
                        {dayjs(item.createTime ?? 0).format('MM.DD HH:mm')}
                      </span>
                    </div>
                    <i className={styles['icon-arrow']}></i>
                  </div>
                </div>
              ))}
            </ul>
          )}
        </InfiniteScrollView>
      </ScrollToTopButton>
    </div>
  )
}

export default List
