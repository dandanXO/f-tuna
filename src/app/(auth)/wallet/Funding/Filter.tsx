import { FundingTime, FundingType } from '@/hp/querys/funding'
import { useLocale } from '@/hp/component/Locale'
import React, { useEffect, useState } from 'react'
import styles from '@/app/(auth)/wallet/Funding/style.module.scss'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type ITypeOption = {
  label: string
  value: FundingType
}

type ITimeOption = {
  label: string
  value: FundingTime
}

const Filter = (props: {
  onChangeType: (value: FundingType) => void
  onChangeTime: (value: FundingTime) => void
}) => {
  const t = useLocale()

  const typeOptions: ITypeOption[] = [
    { value: FundingType.All, label: t('profile.funding.all') },
    { value: FundingType.Recharge, label: t('profile.funding.recharge') },
    { value: FundingType.Withdrawl, label: t('profile.funding.withdrawl') },
    { value: FundingType.Transfer, label: t('profile.funding.transfer') },
    { value: FundingType.Dividend, label: t('profile.funding.dividend') },
    {
      value: FundingType.RechargeByOther,
      label: t('profile.funding.rechargeByOther'),
    },
    { value: FundingType.AddCoin, label: t('profile.funding.addCoin') },
    { value: FundingType.DeleteCoin, label: t('profile.funding.deleteCoin') },
  ]

  const timeOptions: ITimeOption[] = [
    { value: FundingTime.Today, label: t('profile.funding.today') },
    { value: FundingTime.Yesterday, label: t('profile.funding.yesterday') },
    { value: FundingTime.SevenDays, label: t('profile.funding.7days') },
    { value: FundingTime.ThirtyDays, label: t('profile.funding.30days') },
  ]

  const [activeType, setActiveType] = useState(typeOptions[0])
  const [activeTime, setActiveTime] = useState(timeOptions[0])

  useEffect(() => {
    props.onChangeType(typeOptions[0].value)
    props.onChangeTime(timeOptions[0].value)
  }, [])

  const selectType = (item: ITypeOption) => () => {
    setActiveType(item)
    props.onChangeType(item.value)
  }

  const selectTime = (item: ITimeOption) => () => {
    setActiveTime(item)
    props.onChangeTime(item.value)
  }

  return (
    <div className={styles.filter}>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger className={styles['trigger']}>
          {activeTime.label}
          <i></i>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="content">
          {timeOptions.map((item) => (
            <DropdownMenuItem onClick={selectTime(item)} key={item.value}>
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger className={styles['trigger']}>
          {activeType.label}
          <i></i>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {typeOptions.map((item) => (
            <DropdownMenuItem onClick={selectType(item)} key={item.value}>
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default Filter
