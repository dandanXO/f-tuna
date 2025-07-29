import styles from './styles.module.scss'
import { useLocale } from '@/hp/component/Locale'
import BaseButton from '@/components/BaseButton'
import React from 'react'

type Props = {
  day: number
  bonus: number
  text: string
  className: string
  loading: boolean
  disabled: boolean
} & React.HTMLAttributes<HTMLDivElement | HTMLButtonElement>

const CheckinItem = ({ day, bonus, text, className, ...props }: Props) => {
  const t = useLocale()

  return (
    <div className={`${styles.checkinItem} ${className && styles[className]}`}>
      <span className={styles.day}>
        {t('promotion.dailyCheckin.day')} {day}
      </span>
      <div className={styles.amount}>
        <span>+{bonus}</span>
        <i></i>
      </div>
      <BaseButton
        className={styles.button}
        loading={props.loading}
        disabled={props.disabled}
        onClick={props.onClick}
      >
        {text}
      </BaseButton>
    </div>
  )
}

export default CheckinItem
