import * as React from 'react'
import styles from './styles/Description.module.scss'
import { useLocale } from '@/hp/component/Locale'

export interface GiftDescProps {
  description: string
}

const Description = ({ description }: GiftDescProps) => {
  const t = useLocale()
  return (
    <React.Fragment>
      <div className={styles['gift-description']}>
        <div className={styles['description-title']}>
          {t('vip.detail.ruleDescription')}
        </div>
        <div className={styles['description-text']}>{description}</div>
      </div>
    </React.Fragment>
  )
}

export default Description
