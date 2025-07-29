'use client'
import { useLocale } from '@/hp/component/Locale'
import React, { useEffect, useState } from 'react'
import '../common.scss'
import { useGetShareJackpotRules } from '@/hp/querys/promotion'
import dayjs from 'dayjs'
import { amountFormatTr } from '@/utils/common'

const ShareTheJackpotDetails = () => {
  const t = useLocale()
  const [initData, setInitData] = useState([])
  const { data: tdata, refetch } = useGetShareJackpotRules()
  const { data } = tdata || {}
  useEffect(() => {
    if (!data) return
    setInitData(
      data.map((v: any) => {
        const string = String(v.dayTime)
        const date = `${string.slice(0, 4)}-${string.slice(4, 6)}-${string.slice(6, 8)}`
        const formatDate = dayjs(date).format('YYYY-MM-DD ddd')
        return { ...v, formatDate }
      })
    )
  }, [data])

  const columns = [
    {
      field: 'formatDate',
      label: t('promotion.detailsShareJackpot.time'),
    },
    {
      field: 'peopleNum',
      label: t('promotion.detailsShareJackpot.peopleNum'),
    },
    {
      field: 'amountBonus',
      label: t('promotion.details.claimBonus'),
    },
  ]
  return (
    <div className="promotion-details">
      <div className="details-table">
        <div className="table-row table-row__header table-row__header-extra-extra">
          {columns.map((col, index) => (
            <div className="table-col" key={index}>
              {col.label}
            </div>
          ))}
        </div>
        {initData?.map((row, index) => (
          <div className="table-row" key={index}>
            {columns.map((col, index) => (
              <div className="table-col" key={index}>
                {col.field === 'amountBonus'
                  ? row[col.field] || row[col.field] === 0
                    ? amountFormatTr(row[col.field])
                    : '-'
                  : row[col.field] ?? '-'}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ShareTheJackpotDetails
