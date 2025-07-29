import React, { useEffect, useState } from 'react'
import './index.scss'
import Image from 'next/image'
import { localCache } from '@fenix/sdk/dist/utils/cache'

const BannerUI = () => {
  // const [hoverIndex, setHoverIndex] = useState<boolean | null>(null)
  const [highlight, setHighlight] = useState<boolean>(false)
  useEffect(() => {
    const interval = setInterval(() => {
      setHighlight((prev) => !prev)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const onClickAffiliate = () => {
    // const url = localCache.getCache('endpoint')
    //   ? `https://affiliate.${localCache.getCache('endpoint')}`
    //   : 'https://affiliate.ab77.com/'
    const url = 'https://affiliate.ab77.com/'
    window.open(url, '_blank')
    // window.open('https://ab77aff.com/', '_blank')
  }
  return (
    <div
      className="banner-container"
      // onClick={() => window.open('https://ab77aff.com', '_blank')}
      // 替换为根据实际情况获取的链接 24/4/2025
      onClick={onClickAffiliate}
    >
      <div
        className={'content'}
        // className={`content ${highlight ? 'highlight' : ''}`}
        // onMouseEnter={() => setHoverIndex(true)}
        // onMouseLeave={() => setHoverIndex(false)}
      >
        <Image
          className="image1"
          src={'/assets/home/bannerUI/banner-ui-poker.png'}
          alt=""
          width={1200}
          height={200}
        />
        <Image
          className="image2"
          src={'/assets/home/bannerUI/banner-ui-middle.png'}
          alt=""
          width={1200}
          height={200}
        />

        <button className="image-button">Tham gia ngay</button>

        {/*<Image*/}
        {/*  src={*/}
        {/*    hoverIndex*/}
        {/*      ? '/assets/home/bannerUI/banner-ui-hover.png'*/}
        {/*      : '/assets/home/bannerUI/banner-ui.png'*/}
        {/*  }*/}
        {/*  alt=""*/}
        {/*  width={1200}*/}
        {/*  height={200}*/}
        {/*/>*/}
      </div>
    </div>
  )
}

export default BannerUI
