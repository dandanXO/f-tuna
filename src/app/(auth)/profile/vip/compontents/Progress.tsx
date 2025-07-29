'use client'
import styles from './styles/progress.module.scss'
import * as React from 'react'

export interface ProgressProps {
  progress: number
}

const Progress = ({ progress }: ProgressProps) => {
  return (
    <React.Fragment>
      <div className={styles['progress']}>
        <div className={styles['progress-root']}>
          <div
            className={styles['progress-indicator']}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </React.Fragment>
  )
}

export default Progress
