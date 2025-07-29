import styles from './style.module.scss'
import Image from 'next/image'
import { useState } from 'react'
import { domainFilter } from '@/app/utils'
import { IPay } from '@/hp/querys/deposit'

function PayList({
  list,
  onSelect,
}: {
  list: IPay[]
  onSelect: (pay: IPay) => void
}) {
  const [activeTab, setActiveTab] = useState(0)

  const onSelectPay = (index: number, pay: IPay) => {
    setActiveTab(index)
    onSelect(pay)
  }

  return (
    <div className={styles.depositPayMethods}>
      {list.map((item, index) => (
        <div
          key={index}
          onClick={() => onSelectPay(index, item)}
          className={`${styles.depositPayMethod} ${activeTab === index ? styles.active : ''}`}
        >
          <Image
            className={styles.img}
            src={domainFilter(item.paymentLogo ?? '')}
            alt="paymentLogo"
            width={36}
            height={36}
            unoptimized
          />
          <p className={`${styles.name} truncate`}>{item.paymentName}</p>
        </div>
      ))}
    </div>
  )
}

export default PayList
