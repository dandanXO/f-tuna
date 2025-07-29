import React, { useEffect } from 'react'
import { InfiniteData, UseInfiniteQueryResult } from '@tanstack/react-query'
import { useInView } from 'react-intersection-observer'
import { AxiosResponse } from 'axios'
import { PaginationResult } from '@/hp/service/types'
import { compact } from 'lodash-es'
import Image from 'next/image'
import cs from 'classnames'
import styles from './styles.module.scss'
import { useLocale } from '../Locale'

export type TDataToRowItem<ResponseData, RowItemData> = (
  data: InfiniteData<AxiosResponse<PaginationResult<ResponseData>>>
) => RowItemData[]
export type TInfiniteScrollViewProps<ResponseData, RowItemData> = {
  children?: (
    items: RowItemData[],
    data: InfiniteData<AxiosResponse<PaginationResult<ResponseData>>>
  ) => React.ReactNode
  infiniteQuery: UseInfiniteQueryResult<
    InfiniteData<AxiosResponse<PaginationResult<ResponseData>>>
  >
  loadingMoreView: React.ReactNode
  loadingView: React.ReactNode
  noDataView: React.ReactNode
  errorView?: React.ReactNode
  dataToRowItem: TDataToRowItem<ResponseData, RowItemData>
  renderRow?: (rowItem: RowItemData) => React.ReactNode
}
function InfiniteScrollView<ResponseData, RowItemData>(
  props: TInfiniteScrollViewProps<ResponseData, RowItemData>
) {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    refetch,
    isRefetching,
  } = props.infiniteQuery
  const t = useLocale()
  const { ref, inView } = useInView()
  useEffect(() => {
    if (inView) {
      fetchNextPage()
    }
  }, [fetchNextPage, inView])

  if (isError) return props.errorView
  if (isLoading) return props.loadingView
  if (data?.pages.length === 1 && compact(data?.pages).length === 0)
    return (
      props.errorView || (
        <div style={{ textAlign: 'center' }}>
          {t('global.failedToLoad')}
          <button onClick={() => refetch()} style={{ verticalAlign: 'middle' }}>
            <Image
              className={cs({ [styles.refreshing]: isRefetching })}
              src="/assets/order/Icon_refresh_gray.svg"
              alt={''}
              width={24}
              height={24}
            />
          </button>
        </div>
      )
    )

  const items: RowItemData[] = props.dataToRowItem(data!)

  if (!items.length) return props.noDataView

  return (
    <div>
      {props.renderRow && items.map(props.renderRow)}
      {props.children && props.children(items, data!)}
      {hasNextPage && <div ref={ref}>{props.loadingView}</div>}
    </div>
  )
}
export default InfiniteScrollView
