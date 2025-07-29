'use client'
import { useLocale } from '@/hp/component/Locale'
import React, { useEffect, useMemo, useState } from 'react'
import './index.scss'
import {
  useGetSlotBetBonusActivity,
  useGetSlotBetBonusActivityConfig,
  useGetSlotBetBonusRule,
  useSubmitSlotBetBonusActivityMutation,
} from '@/hp/querys/promotion'
import { useAuthenticate } from '@/hp/component/Authenticate'
import {
  IEReliefRule,
  ISlotBetBonusActivityConfig,
  ISlotBetBonusActivityRes,
  UserBetGetBonusInfoVO,
  UserEReliefInfoVO,
} from '@/hp/service/promotion/types'
import { amountFormatTr } from '@/utils/common'
import { Button } from '@/components/ui/button'
import toast from 'react-hot-toast'
import DetailsRule from '@/app/(unauth)/promotion/components/DetailsRule'
import Directions from '@/app/(unauth)/promotion/components/directions'
import dayjs from 'dayjs'
import { useVipLevel } from '@/app/(unauth)/promotion/hooks/useVipLevel'
import { useContentStatus } from '@/app/(unauth)/promotion/hooks/useContentStatus'

const SlotBetBonusDetails = () => {
  const t = useLocale()
  const { user } = useAuthenticate()
  const [slotBonus, setSlotBonus] = useState<ISlotBetBonusActivityConfig>()
  const [userSlotBonus, setUserSlotBonus] = useState<ISlotBetBonusActivityRes>()
  const { levelText } = useVipLevel(slotBonus?.userLevel || [])
  const [timeString, setTimeString] = useState('-')
  const { data: dataConfig, refetch: refetchConfig } =
    useGetSlotBetBonusActivityConfig()
  const { data: userData, refetch } = useGetSlotBetBonusActivity(!!user)
  useEffect(() => {
    if (userData?.data) {
      setUserSlotBonus(userData?.data)
    }

    if (dataConfig?.data?.ereliefRules) {
      let updatedRules = dataConfig.data.ereliefRules
      if (userData?.data) {
        const statusMap = new Map<number, { status: number; id: number }>()
        userData?.data?.userEReliefInfoVOS.forEach(
          (item: UserEReliefInfoVO) => {
            statusMap.set(item.negativeProfitMin, {
              status: item.status || 0,
              id: item.id,
            })
          }
        )

        updatedRules = dataConfig.data.ereliefRules.map(
          (rule: IEReliefRule) => {
            const udpateInfo = statusMap.get(rule.negativeProfitMin)
            return {
              ...rule,
              status:
                udpateInfo !== undefined ? udpateInfo.status : rule.status,
              id: udpateInfo ? udpateInfo.id : rule.id,
            }
          }
        )
      }
      const sortedData = updatedRules.sort(
        (a: IEReliefRule, b: IEReliefRule) =>
          a.negativeProfitMin - b.negativeProfitMin
      )

      setSlotBonus({
        ...dataConfig.data,
        ereliefRules: sortedData,
      })
    }
  }, [dataConfig, userData])

  //申请
  const { mutate } = useSubmitSlotBetBonusActivityMutation()

  const { data: ruleData } = useGetSlotBetBonusRule()
  const ruleTexts = useMemo(() => {
    const { description } = ruleData?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [ruleData?.data[0].description])

  useEffect(() => {
    if (slotBonus?.startTime && slotBonus?.endTime) {
      setTimeString(
        dayjs(slotBonus?.startTime).format('DD/MM/YYYY') +
          ' - ' +
          dayjs(slotBonus?.endTime).format('DD/MM/YYYY')
      )
    } else {
      setTimeString('-')
    }
  }, [slotBonus?.endTime, slotBonus?.startTime])

  const columns = [
    {
      field: 'dailyRecharge',
      label: 'Điều kiện',
    },
    {
      field: 'negativeProfitMin',
      label: t('promotion.detailsBonus.negativeProfit'),
    },
    {
      field: 'amountRelief',
      label: t('promotion.detailsBonus.bonusAmount'),
    },
    {
      field: 'status',
      label: t('promotion.details.claimBonus'),
    },
    {
      field: 'multiple',
      label: 'Yêu cầu doanh thu',
    },
  ]

  const onGetBonusSubmit = (row: UserBetGetBonusInfoVO | UserEReliefInfoVO) => {
    if (!!!user) return
    mutate(
      { activityId: row.id },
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
      <Directions time={timeString} participants={levelText} />
      <div className="slot-details-table">
        <table>
          <thead>
            <tr>
              {columns.map((col, index) => (
                <th key={index}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slotBonus?.ereliefRules?.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {rowIndex === 0 && (
                  <td
                    className="merged-cell first-merged-col"
                    rowSpan={slotBonus?.ereliefRules.length}
                    colSpan={1}
                  >
                    <p>Tiền gửi hàng ngày</p>
                    <p>{amountFormatTr(slotBonus?.dailyRecharge)}&nbsp;VNĐ</p>
                  </td>
                )}
                {columns.slice(1, -1).map((col, colIndex) => (
                  <td key={colIndex}>
                    {col.field === 'status' ? (
                      <Button
                        onClick={() => onGetBonusSubmit(row)}
                        disabled={row.status !== 2}
                        className={`content-btn ${
                          useContentStatus(
                            row.status,
                            `${amountFormatTr(userSlotBonus?.negativeProfit)}/${amountFormatTr(row.negativeProfitMin)}`
                          )?.className
                        }`}
                      >
                        {
                          useContentStatus(
                            row.status,
                            `${amountFormatTr(userSlotBonus?.negativeProfit)}/${amountFormatTr(row.negativeProfitMin)}`
                          )?.text
                        }
                      </Button>
                    ) : (
                      <span>{amountFormatTr(row[col.field])}</span>
                    )}
                  </td>
                ))}
                {rowIndex === 0 && (
                  <td
                    rowSpan={slotBonus?.ereliefRules?.length}
                    colSpan={5}
                    className="merged-cell"
                  >
                    Doanh thu x{slotBonus?.multiple || 0}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DetailsRule
        ruleTexts={ruleTexts}
        title={'CHÍNH SÁCH KHUYẾN MÃI'}
        titleCenter={true}
      />
    </div>
  )
}

export default SlotBetBonusDetails
