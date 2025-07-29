import styles from './style.module.scss'
import { useLocale } from '@/hp/component/Locale'

function StepHeading({ index = 1, text }: { index: number; text: string }) {
  const t = useLocale()

  return (
    <div className={styles['step-heading']}>
      <span>
        {t('wallet.step')} {index} {'>'}{' '}
      </span>
      <span>{text}</span>
    </div>
  )
}

export default StepHeading
