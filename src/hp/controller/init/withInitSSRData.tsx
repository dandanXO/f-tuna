import { useQuery, UseQueryResult } from '@tanstack/react-query'
import createSSRData from '@/hp/utils/createSSRData'
import { getHomeNotice } from '../../service/message'

export type THomeControllerProps = {
  SSRData: {
    useBanner: () => UseQueryResult
    useGameInfos: () => UseQueryResult
  }
}

export const queryKeys = {
  banner: ['home', 'banner'],
  gameInfos: ['home', 'gameInfos'],
}

const prefetchPageQuery = {
  homeNotice: {
    queryKey: ['home', 'notice'],
    queryFn: getHomeNotice,
  },
}
export const useHomeNotice = () => {
  return useQuery(prefetchPageQuery.homeNotice)
}
export const SSRQuery = {
  useHomeNotice,
}

export const withInitSSRData = createSSRData(prefetchPageQuery)
