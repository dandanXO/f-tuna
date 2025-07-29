import { useGetReferralRallyRule } from '@/hp/querys/promotion'
import React from 'react'

const Rule = () => {
  const { data } = useGetReferralRallyRule()
  const { description } = data?.data[0] || { description: '' }
  return (
    <div className="rule-container">
      <h2 className="promotion-rule-title">CHÍNH SÁCH KHUYẾN MÃI</h2>
      <div
        className="promotion-rule-section"
        contentEditable={false}
        dangerouslySetInnerHTML={{
          __html: description || '',
        }}
      ></div>
    </div>
  )
}

export default Rule
