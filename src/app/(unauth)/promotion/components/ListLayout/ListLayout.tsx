import React, { ReactNode } from 'react'
import './index.scss'

type PromotionDetailsProps = {
  children?: ReactNode
}

const ListLayout = (props: PromotionDetailsProps) => {
  const { children } = props
  return (
    <div className="list-layout-container">
      <div className="list-layout-content">
        <div className="list-layout-header">
          <div className="title">{`Khuyến mãi không thể bỏ qua Chỉ dành cho bạn!`}</div>
          {/*<div className="subtitle">Ưu đãi vô cùng hấp dẫn</div>*/}
          <img src="/promotion/list/header-img.png" alt="" />
        </div>
        <div className="list-layout-item">{children}</div>
      </div>
    </div>
  )
}

export default ListLayout
