import { useInfiniteQuery } from '@tanstack/react-query'
import { newGetTimestamp } from '@/utils/common'
import { FundingAPI } from '@/hp/service/funding/types'
import { getFundingList } from '@/hp/service/funding'

export enum FundingType {
  All = -2,
  Recharge = 0,
  Withdrawl = 1,
  Transfer = 2,
  Dividend = 3,
  RechargeByOther = 4,
  AddCoin = 5,
  DeleteCoin = 6,
}

export enum FundingTime {
  Today = 0,
  Yesterday = 1,
  SevenDays = 7,
  ThirtyDays = 30,
}

export enum FundingStatus {
  Processing = 0,
  Success = 1,
  Failure = 2,
}

// 获取资金明细列表
export const useFundingListInfiniteQuery = (
  type: FundingType,
  time: FundingTime
) => {
  return useInfiniteQuery({
    queryKey: [FundingAPI.FundingListUrl, type, time],
    queryFn: ({ pageParam = 1 }) => {
      return getFundingList({
        types: type === FundingType.All ? undefined : [type],
        startTime: newGetTimestamp(time)[0],
        endTime: newGetTimestamp(time)[1],
        current: pageParam,
        size: 15,
      })
    },
    initialPageParam: 1,
    getPreviousPageParam: () => undefined,
    getNextPageParam: (lastPage) => {
      return lastPage?.data?.current >= lastPage?.data?.pages
        ? undefined
        : lastPage?.data?.current + 1
    },
    staleTime: 0,
    refetchOnMount: 'always',
  })
}
