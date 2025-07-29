import { useMemo } from 'react'
import dayjs from 'dayjs'
import { amountFilter } from '@/utils/common'

export interface IField {
  label: string
  field: string
  value?: any
  hideCopyButton?: boolean
  isTime?: boolean
  filterAmount?: boolean
}

const filterTime = (time: number) => {
  return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
}

export const useGetFields = (target: any, fields: IField[]) => {
  return useMemo(() => {
    if (target) {
      return fields.map((v) => {
        const field = v.field
        let value = target[field]
        if (v.isTime) {
          value = value ? filterTime(value) : ''
        }
        if (v.filterAmount) {
          value = value ? amountFilter(value) : ''
        }

        if (field === 'amount' && value !== undefined) {
          value = `${value} VND`
        }
        if (field === 'digitalAmount' && value !== undefined) {
          value = `${value} USDT`
        }
        return {
          ...v,
          value,
        }
      })
    }
    return []
  }, [target, fields])
}
