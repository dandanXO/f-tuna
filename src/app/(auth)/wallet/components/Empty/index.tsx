import { ReactNode } from 'react'
import styles from './style.module.scss'
import Image from 'next/image'

const Empty = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => {
  return (
    <div className={`${styles.empty} ${className} absolute h-full w-full`}>
      <Image
        src="/assets/wallet/empty.svg"
        alt="empty"
        width={100}
        height={100}
      />
      <div className={styles.emptyDesc}>{children}</div>
    </div>
  )
}

export default Empty
