import createSSRData from '@/hp/utils/createSSRData'
import { useQuery } from '@tanstack/react-query'
import { getBanner } from '../../service/promotion'
import { getGameInfos } from '../../service/game'
import { getLiveMatch } from '@/hp/service/live'

export const queryKeys = {
  banner: ['home', 'banner'],
  gameInfos: ['home', 'gameInfos'],
  event: ['home', 'event'],
  liveMatch: ['liveMatch'],
}

const prefetchPageQuery = {
  banner: {
    queryKey: queryKeys.banner,
    queryFn: getBanner,
  },
  gameInfos: {
    queryKey: queryKeys.gameInfos,
    queryFn: getGameInfos,
  },
  liveMatch: {
    queryKey: queryKeys.liveMatch,
    queryFn: getLiveMatch,
  },
  // event: {
  //   queryKey: queryKeys.event,
  //   queryFn: getEventRecommend,
  // },
}

export const useBanner = () => {
  return useQuery(prefetchPageQuery.banner)
}

export const useGameInfos = () => useQuery(prefetchPageQuery.gameInfos)

export const useLiveMatch = () => useQuery(prefetchPageQuery.liveMatch)

// export const useEventRecommend = () => useQuery(prefetchPageQuery.event)

export const SSRQuery = {
  useBanner,
  useGameInfos,
  useLiveMatch,
  // useEventRecommend,
}

export const withSSRData = createSSRData(prefetchPageQuery)
