import { useMemo } from 'react'
import { useLocale } from '@/hp/component/Locale'

const isArrayConsecutive = (arr: number[]) => {
  arr.sort(function (a, b) {
    return a - b
  })

  if (arr.length <= 1) {
    return false
  }

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] - arr[i - 1] !== 1) {
      return false
    }
  }
  return true
}

export function useVipLevel(levels: number[] = []) {
  const t = useLocale()

  const levelText = useMemo(() => {
    if (!levels.length) return '-'

    if (levels.length > 10) {
      return t('promotion.detailsDesc.allMembers')
    }

    // 判断等级是否连续
    if (isArrayConsecutive(levels)) {
      return `VIP${Math.min(...levels)}-VIP${Math.max(...levels)}`
    } else {
      return `VIP${levels.join(', ')}`
    }
  }, [levels, t])

  return {
    levelText,
  }
}
