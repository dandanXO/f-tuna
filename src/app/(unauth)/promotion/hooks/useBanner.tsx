import { useMemo } from 'react'
import { useGetPromotionList } from '@/hp/querys/promotion'
import { domainFilter } from '@/utils/common'

export const useBannerUrl = (pathname: string | null) => {
  // 活动列表
  const { data: dataList } = useGetPromotionList()
  const { records } = dataList?.data || []

  const bannerUrl = useMemo(() => {
    if (records?.length && pathname) {
      const lastSegment = pathname.split('/').pop()
      const filteredRecord = records.find((record: any) => {
        const pcJumpLink = record.bannerUrls?.[0]?.pcJumpLink
        return lastSegment === pcJumpLink
      })
      if (filteredRecord) {
        return domainFilter(filteredRecord.bannerUrls?.[0]?.pcDetailUrl)
      }
    }
    return ''
  }, [pathname, records])

  // console.log(pathname, bannerUrl, 'get banner...')
  return bannerUrl
}
