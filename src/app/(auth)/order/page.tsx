'use client'
import styles from './styles/index.module.scss'
import Filter from './components/Filter'
import Summary from './components/Summary'
import { useSearchParams } from 'next/navigation'
import Category from './components/CategoryList'
import DetailList from './components/DetailList'
import { useOrderListQuery } from '@/hp/querys/order'

function Order() {
  const searchParams = useSearchParams()

  const day =
    searchParams!.get('day') === null ? -1 : Number(searchParams!.get('day'))
  const status = Number(searchParams!.get('status')) ?? 0
  const {
    data: order,
    isFetching: loading,
    refetch,
  } = useOrderListQuery(day, status)
  return (
    <>
      <Filter />
      <Summary order={order?.data} refresh={refetch} loading={loading} />
      <div className={styles['order']}>
        <Category order={order?.data} loading={loading} />
        <DetailList />
      </div>
    </>
  )
}

export default Order
