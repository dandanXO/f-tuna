import { getPlatformMaintain } from '@/hp/service/common'
import { useQuery } from '@tanstack/react-query'
function usePlatformMaintain() {
  return useQuery({
    queryKey: ['platformMaintain'],
    queryFn: async () => {
      const {
        data: { status, deviceType, disableService, startTime, endTime },
      } = await getPlatformMaintain()

      if (status === 1 && deviceType?.includes(0) && disableService === 1) {
        return {
          status: true,
          startTime: startTime ?? null,
          endTime: endTime ?? null,
        }
      } else {
        return {
          status: false,
          startTime: null,
          endTime: null,
        }
      }
    },
    staleTime: 0,
  })
}

export default usePlatformMaintain
