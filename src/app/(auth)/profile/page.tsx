'use client'
import React from 'react'
import styles from './styles/page.module.scss'
import Message from './message/page'

export default function Profile() {
  return (
    <div className={styles['profile']}>
      <Message />
    </div>
  )
}
