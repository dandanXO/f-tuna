import React, { useState, useEffect } from 'react'
import { RefreshCcw } from 'lucide-react'
import { amountFilter } from '@/utils/common'
import './amountEle.scss'

interface AmountELeProps {
  description: string
  amount: number
  refresh: () => void
}

const AmountELe = (props: AmountELeProps) => {
  const [rotate, setRotate] = useState(false)

  useEffect(() => {
    if (rotate) {
      const timer = setTimeout(() => {
        setRotate(false)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [rotate])

  const handleRefresh = () => {
    if (!rotate) {
      setRotate(true)
      props.refresh()
    }
  }

  return (
    <div className="amount-contianer">
      <div className="description">{props.description}</div>
      <div className="amount-box">
        <span className="amount">{amountFilter(props.amount || 0)} VND</span>
        <RefreshCcw
          className={`icon ${rotate ? 'rotate' : ''}`}
          size={16}
          strokeWidth={3}
          color="rgba(128, 128, 137, 1)"
          onClick={handleRefresh}
        />
      </div>
    </div>
  )
}

export default AmountELe
