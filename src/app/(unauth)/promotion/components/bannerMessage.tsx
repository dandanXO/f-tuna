import React from 'react'
// import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
interface BannerMessageProps {
  title?: string
  description?: string
}

const BannerMessage = (props: BannerMessageProps) => {
  const router = useRouter()
  return (
    <div className="banner-message">
      {/* <div className="callback-box">
        <div className="callback" onClick={() => router.push('/promotion')}>
          <ArrowLeft
            className="icon"
            size={18}
            color="rgba(39, 39, 42, 1)"
            strokeWidth={2}
          />
          <span>Quay lại</span>
        </div>
      </div> */}

      <div className="callback"></div>
      <div className="newIcon">MỚI</div>
      <div className="title">{props.title}</div>
      <div className="description">{props.description}</div>
    </div>
  )
}

export default BannerMessage
