import * as React from 'react'
import styles from '../styles/step.module.scss'
import { useLocale } from '@/hp/component/Locale'
export interface StepProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  img: string
  stepIndex: number
}

const Step = React.forwardRef<HTMLButtonElement, StepProps>(
  ({ img, stepIndex }, ...props) => {
    const t = useLocale()

    return (
      <React.Fragment>
        <div className={styles['step-item']}>
          <div className={styles['step-title']}>
            {t('wallet.step')} {stepIndex}
            <div className={styles['step-bottom']}></div>
          </div>

          <div className={styles['step-img']}>
            <img src={img} />
          </div>
        </div>
      </React.Fragment>
    )
  }
)
Step.displayName = 'Step'

export default Step
