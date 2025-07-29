import createSSRData from '@/hp/utils/createSSRData'
import { useQuery } from '@tanstack/react-query'
import { getVipConfig, getVipInfo } from '../../service/vip'

export const queryKeys = {
  vipInfos: ['vip', 'vipInfos'],
  vipConfig: ['vip', 'vipConfig'],
}

const prefetchPageQuery = {
  vipInfos: {
    queryKey: queryKeys.vipInfos,
    queryFn: getVipInfo,
  },
  vipConfig: {
    queryKey: queryKeys.vipConfig,
    queryFn: getVipConfig,
  },
}

export const useVipInfos = () => useQuery(prefetchPageQuery.vipInfos)

export const useVipInConfigsfos = () => useQuery(prefetchPageQuery.vipConfig)

export const SSRQuery = {
  useVipInfos,
  useVipInConfigsfos,
}

export const withSSRData = createSSRData(prefetchPageQuery)
