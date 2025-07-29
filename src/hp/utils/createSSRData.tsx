import React from 'react'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'

import { QueryClient, UseQueryOptions } from '@tanstack/react-query'

export type TPrefetchPageQuery = {
  [key: string]: UseQueryOptions
}
const initPagePrefetchQuery = async (prefetchPageQuery: TPrefetchPageQuery) => {
  const queryClient = new QueryClient()
  for (const queryInfo in prefetchPageQuery) {
    await queryClient.prefetchQuery(prefetchPageQuery[queryInfo])
  }
  return queryClient
}

export default function createSSRData(prefetchPageQuery: TPrefetchPageQuery) {
  return function withSSRData<P extends object>(
    WrappedComponent: React.ComponentType<P>
  ) {
    return async function F(props: P) {
      const queryClient = await initPagePrefetchQuery(prefetchPageQuery)
      return (
        <HydrationBoundary state={dehydrate(queryClient)}>
          <WrappedComponent {...props} />
        </HydrationBoundary>
      )
    }
  }
}
