import React from 'react'
import './index.scss'
import Image from 'next/image'

const LoadingELe = () => {
  return (
    <div className="video-loading-container">
      <div className="live-content">
        <div className="video">
          <div className="video-title">
            <Image
              src="/assets/home/video/play-circle.svg"
              alt=""
              width={24}
              height={24}
            />
            Trực tiếp thể thao
          </div>
          <div className="un-live-frame">
            <div className="un-live-title">
              Không có trận đấu nào vào lúc này. Xin vui lòng tiếp tục theo dõi
              chúng tôi
            </div>
          </div>
        </div>

        <div className="live-list-content">
          <div className="video-title">
            <Image
              src="/assets/home/video/play-circle.svg"
              alt=""
              width={24}
              height={24}
            />
            Trận đấu thể thao nổi bật
          </div>
          <div className="hint">
            <div className="text">
              <span>Để biết thêm nội dung thú vị, hãy truy cập AB77</span>
              <Image
                src={'/assets/home/video/logo.png'}
                width={104}
                height={64}
                alt="logo"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingELe
