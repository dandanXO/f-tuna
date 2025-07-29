'use client'
import { useLocale } from '@/hp/component/Locale'
import React, { useEffect, useMemo, useState } from 'react'
import './index.scss'
import {
  useGetBetBonusActivity,
  useGetBetBonusActivityConfig,
  useGetBetBonusRule,
  useSubmitBetBonusActivityMutation,
} from '@/hp/querys/promotion'
import { useAuthenticate } from '@/hp/component/Authenticate'
import {
  IBetBonusActivityConfig,
  ISlotBetBonusActivityConfig,
  UserBetGetBonusInfoVO,
  UserEReliefInfoVO,
} from '@/hp/service/promotion/types'
import { sortBy } from 'lodash-es'
import { amountFormatTr } from '@/utils/common'
import { Button } from '@/components/ui/button'
import toast from 'react-hot-toast'
import { useContentStatus } from '@/app/(unauth)/promotion/hooks/useContentStatus'
import DetailsRule from '@/app/(unauth)/promotion/components/DetailsRule'

const BetBonusDetails = () => {
  const t = useLocale()
  const { user } = useAuthenticate()
  const [bonusTableRows, setBonusTableRows] = useState<
    | UserBetGetBonusInfoVO[]
    | UserEReliefInfoVO[]
    | IBetBonusActivityConfig[]
    | ISlotBetBonusActivityConfig[]
  >([])

  //获取用户每周投注送奖金活动信息
  const { data, refetch } = useGetBetBonusActivity({
    queryKey: ['promotion', 'getBetBonusActivity'],
    enabled: !!user,
  })
  //获取每周投注送奖金活动配置
  const { data: dataConfig, refetch: refetchConfig } =
    useGetBetBonusActivityConfig()
  //申请
  const { mutate } = useSubmitBetBonusActivityMutation()
  // const { data: ruleData } = useGetBetBonusRule()
  // const ruleTexts = useMemo(() => {
  //   const { description } = ruleData?.data[0] || { description: '' }
  //   if (description) {
  //     return description.split('\n')
  //   }
  //   return []
  // }, [ruleData?.data[0].description])

  const columns = [
    {
      field: 'betAmountLimit',
      label: t('promotion.detailsBonus.betAmountLimit'),
    },
    {
      field: 'amountReward',
      label: t('promotion.detailsBonus.amountReward'),
    },
    {
      field: 'status',
      label: t('promotion.details.claimBonus'),
    },
  ]

  useEffect(() => {
    let rows = []
    if (!!user) {
      rows = data?.data?.userBetGetBonusInfoVOS || []
    } else {
      rows = dataConfig?.data || []
    }
    if (rows.length) {
      const userValidBetAmount = data?.data?.validBetAmount || 0
      rows = rows.map((row) => ({
        ...row,
        userValidBetAmount,
      }))
      setBonusTableRows(sortBy(rows, ['betAmountLimit']))
    }
  }, [user, data, dataConfig])

  const onGetBonusSubmit = (row: UserBetGetBonusInfoVO | UserEReliefInfoVO) => {
    if (!!!user) return

    mutate(
      { activityId: Number(row.id) },
      {
        onSuccess: () => {
          row.status = 6
          refetch()
          refetchConfig()
          toast.success(
            t('promotion.detailsBonus.receivedSuccessful', {
              amount: amountFormatTr(row?.amountReward),
            })
          )
        },
      }
    )
  }

  return (
    <div className="promotion-details">
      <div className="details-table">
        <table>
          <thead>
            <tr>
              {columns.map((col, index) => (
                <th key={index}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bonusTableRows.map((row, index) => (
              <tr key={index}>
                {columns.map((col, index) => (
                  <td key={index}>
                    {col.field === 'status' ? (
                      <Button
                        onClick={() => onGetBonusSubmit(row)}
                        disabled={row.status !== 2}
                        className={`content-btn ${useContentStatus(row.status, `${row.userValidBetAmount}/${row.betAmountLimit}`)?.className}`}
                      >
                        {
                          useContentStatus(
                            row.status,
                            `${row.userValidBetAmount}/${row.betAmountLimit}`
                          )?.text
                        }
                      </Button>
                    ) : (
                      <span>{amountFormatTr(row[col.field])}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/*<DetailsRule*/}
      {/*  ruleTexts={ruleTexts}*/}
      {/*  title={'CHÍNH SÁCH KHUYẾN MÃI'}*/}
      {/*  titleCenter={true}*/}
      {/*/>*/}
    </div>
  )
}

export default BetBonusDetails
