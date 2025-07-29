import styles from './TipBar.module.scss'
import Image from 'next/image'

const TipBar = ({
  text = 'Sự kiện này chưa bắt đầu',
  showIcon = true,
}: {
  text?: string
  showIcon?: boolean
}) => {
  return (
    <div className={styles.TipBar}>
      {showIcon && (
        <Image
          alt="icon"
          src={'/promotion/details/icon_warning.svg'}
          width="20"
          height="20"
        />
      )}
      <span>{text}</span>
    </div>
  )
}

export default TipBar
