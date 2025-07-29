import React from 'react'
import PromoList from './PromoList'
import ListLayout from './components/ListLayout/ListLayout'

const Promotion = () => {
  return (
    <ListLayout>
      {/* <div className="promoList-banner"></div> */}
      <PromoList />
    </ListLayout>
  )
}

export default Promotion
