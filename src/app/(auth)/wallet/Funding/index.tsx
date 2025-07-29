import React, { useState } from 'react'
import { FundingTime, FundingType } from '@/hp/querys/funding'
import { IFundingOrders } from '@/hp/service/funding/types'
import styles from './style.module.scss'
import Filter from './Filter'
import List from './List'
import Details from './Details'

function Funding() {
  const [details, setDetails] = useState<IFundingOrders | null>(null)

  const [type, setType] = useState<FundingType>(FundingType.All)
  const [time, setTime] = useState<FundingTime>(FundingTime.Today)

  return (
    <div className={styles.funding}>
      <Details
        style={{ display: details ? 'block' : 'none' }}
        onBack={() => setDetails(null)}
        details={details}
      />
      <div
        className={styles.listWrap}
        style={{
          display: details ? 'none' : 'flex',
        }}
      >
        <Filter
          onChangeType={(v) => setType(v)}
          onChangeTime={(v) => setTime(v)}
        />
        <List type={type} time={time} onOpenDetails={(v) => setDetails(v)} />
      </div>
    </div>
  )
}

export default Funding
