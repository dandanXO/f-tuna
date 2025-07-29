import { Button, ButtonProps } from '@/components/ui/button'
import styles from './style.module.scss'

type PropType = {
  icon?: 'back' | 'down'
} & ButtonProps

const BaseButton = ({ icon = 'back', ...restProps }: PropType) => {
  return (
    <Button className={styles.backButton} {...restProps} variant="secondary">
      <i className={`${styles.icon} ${styles[icon]}`}></i>
    </Button>
  )
}

export default BaseButton
