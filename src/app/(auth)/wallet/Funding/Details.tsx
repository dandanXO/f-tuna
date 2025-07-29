import { useLocale } from '@/hp/component/Locale'
import { useGetOrderType } from '@/app/(auth)/wallet/hooks/useGetOrderType'
import { useGetFields } from '@/app/(auth)/wallet/hooks/useDetailsFields'
import styles from '@/app/(auth)/wallet/Funding/style.module.scss'
import OrderPanel from '@/app/(auth)/wallet/components/OrderPanel'
import { amountFilter } from '@/utils/common'
import DetailsCellGroup from '@/app/(auth)/wallet/components/DetailsCellGroup'
import BackButton from '@/components/BackButton'
import React from 'react'
import { IFundingOrders } from '@/hp/service/funding/types'

const Details = ({
  details,
  onBack,
  ...props
}: {
  details: IFundingOrders | null
  onBack: () => void
} & React.HTMLAttributes<HTMLDivElement>) => {
  const t = useLocale()

  const { getOrderType } = useGetOrderType()

  let target = null
  if (details) {
    target = Object.assign({}, details, {
      type: getOrderType(details.type),
      // 到账金额显示：失败显示0 其他状态显示：实际到账金额获取不到则显示发起金额
      realAmount:
        details.status === 2
          ? null
          : amountFilter(details.realAmount || details.amount),
      digitalAmount:
        details.digitalAmount === undefined
          ? undefined
          : details.status === 2
            ? undefined
            : details.digitalAmount,
    })
  }

  const orderFields = useGetFields(target, [
    {
      label: t('profile.funding.receivedAmount'),
      field: 'realAmount',
      hideCopyButton: true,
    },
    {
      label: t('profile.funding.receivedUSDT'),
      field: 'digitalAmount',
      hideCopyButton: true,
    },
    {
      label: t('profile.funding.dealType'),
      field: 'type',
      hideCopyButton: true,
    },
    {
      label: t('profile.funding.subtype'),
      field: 'subTypeName',
      hideCopyButton: true,
    },
    {
      label: t('profile.funding.dealTime'),
      field: 'updateTime',
      hideCopyButton: true,
      isTime: true,
    },
  ])

  return (
    <div className={styles.details} {...props}>
      <OrderPanel
        status={details?.status}
        type={details?.changeType === 1 ? 'out' : 'in'}
        orderId={details?.orderId}
        amount={amountFilter(details?.amount)}
      />

      <DetailsCellGroup fields={orderFields} />

      <div className={styles.footer}>
        <BackButton onClick={onBack} />
      </div>
    </div>
  )
}

export default Details
