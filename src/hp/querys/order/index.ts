import { getOrderDetail, getOrderList } from '@/hp/service/order'
import { OrderAPI } from '@/hp/service/order/types'
import { newGetTimestamp } from '@/utils/common'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'

export enum Day {
  All = -1,
  Today = 0,
  Yesterday = 1,
  SevenDays = 7,
}

export enum Status {
  NoPaid = 0,
  Canceled = 1,
  Paid = 2,
}
export enum OrderTimeType {
  Bet = 1,
  Paid = 2,
}

export const useOrderListQuery = (day: Day, status: Status) => {
  return useQuery({
    queryKey: [OrderAPI.OrderList, day, status],
    queryFn: () =>
      getOrderList({
        startTime:
          day === -1
            ? new Date().getTime() - 2 * 365 * 24 * 60 * 60 * 1000
            : newGetTimestamp(day)[0],
        // startTime: new Date().getTime() - 2 * 365 * 24 * 60 * 60 * 1000,
        endTime: day === -1 ? new Date().getTime() : newGetTimestamp(day)[1],
        searchTimeType: day === -1 ? undefined : 2,
        ticketStatus: status,
      }),
    staleTime: 0,
  })
}

export const useOrderDetailInfiniteQuery = (
  day: number,
  status: number,
  gameId: number
) => {
  return useInfiniteQuery({
    queryKey: [OrderAPI.OrderDetail, day, status, gameId],
    queryFn: ({ pageParam = 1 }) =>
      getOrderDetail({
        gameId,
        searchTimeType:
          status === Status.Paid ? OrderTimeType.Paid : OrderTimeType.Bet,
        ticketStatus: status,
        startTime:
          day === -1
            ? new Date().getTime() - 2 * 365 * 24 * 60 * 60 * 1000
            : newGetTimestamp(day)[0],
        endTime: day === -1 ? new Date().getTime() : newGetTimestamp(day)[1],
        current: pageParam,
        size: 10,
      }),
    initialPageParam: 1,
    enabled: !!gameId,
    getPreviousPageParam: () => undefined,
    getNextPageParam: (lastPage) => {
      return lastPage?.data?.current >= lastPage?.data?.pages
        ? undefined
        : lastPage?.data?.current + 1
    },
    staleTime: 0,
  })
}
