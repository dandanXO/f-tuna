'use client'
import styles from './styles/cash.module.scss'
import React from 'react'
import Step from './compontents/Step'

const imgs = [1, 2, 3, 4]
export default function Withdraw() {
  return (
    <div className={styles['cash-in']}>
      <div className={styles['cash-in-menus']}></div>
      <div className={styles['cash-in-contents-withdraw']}>
        {imgs.map((item) => (
          <Step
            key={item}
            img={`/assets/help/withdraw/bank/step${item}.jpg`}
            stepIndex={item}
          />
        ))}
      </div>
    </div>
  )
}
