import React from 'react'
import { Button, ButtonProps } from '@/components/ui/button'
import { ReloadIcon } from '@radix-ui/react-icons'
import styles from './style.module.scss'

type PropType = {
  loading?: boolean
  icon?: 'in' | 'customer' | 'confirm'
} & ButtonProps

const BaseButton: React.FC<PropType> = ({
  children,
  loading,
  icon,
  disabled,
  className,
  ...restProps
}) => {
  return (
    <Button
      className={`${styles.baseButton} ${className}`}
      {...restProps}
      disabled={disabled || loading}
    >
      {loading ? (
        <>
          <ReloadIcon className="h-4 w-4 animate-spin" />
        </>
      ) : (
        <>
          {children}
          {icon && <i className={`${styles.icon} ${styles[icon]}`}></i>}
        </>
      )}
    </Button>
  )
}

export default BaseButton
