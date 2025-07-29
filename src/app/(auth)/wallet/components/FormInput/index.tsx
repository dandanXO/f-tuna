import styles from './style.module.scss'
import { Input } from '@/components/ui/input'
import React from 'react'

type Props = {
  type?: string
  tips: string
  highlight?: boolean
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const FormInput = React.forwardRef<HTMLInputElement, InputProps & Props>(
  ({ tips, type = 'text', highlight = false, ...props }, ref) => {
    return (
      <div className={styles.formInputWrapper}>
        <Input
          className={`${styles.formInput} ${highlight ? styles.highlight : ''}`}
          type={type}
          ref={ref}
          {...props}
        />

        <p className={styles.tips}>{tips}</p>
      </div>
    )
  }
)

FormInput.displayName = 'FormInput'

export default FormInput
