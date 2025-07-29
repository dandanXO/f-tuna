'use client'

import styles from './styles.module.scss'

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <div className={styles['error-page']}>{children}</div>
}
