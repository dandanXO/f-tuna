import React from 'react'
// import Image from 'next/image'
import { SSRQuery } from '@/hp/controller/init/withInitSSRData'
// import { Marquee as MarqueeCom } from '@devnomic/marquee'
import '@devnomic/marquee/dist/index.css'
import styles from './styles.module.scss'
import { useAuthenticate } from '@/hp/component/Authenticate'
import toast from 'react-hot-toast'
import MarqueeUI from 'react-fast-marquee'
import { useNoticePopup } from '@/app/_initApp/NoticePopup'

const Marquee = () => {
  const { data } = SSRQuery.useHomeNotice()
  const { user } = useAuthenticate()

  const handleChatwoot = () => {
    if (window && window.$chatwoot) {
      if (user) {
        window.$chatwoot.setUser(`${user.id}`, { name: user.userName })
      }
      window.$chatwoot.toggle('open')
    } else {
      toast.error('Chatwoot is not available')
    }
  }

  const { applyNoticePopup } = useNoticePopup()

  const openPopup = (index: number) => {
    if (data && data.length) {
      const noticeData = data.map((v) => ({
        title: v.title,
        message: v.message,
        createTime: v.createTime,
      }))
      applyNoticePopup(noticeData, index)
    }
  }

  return (
    <div className={styles['main']}>
      <div className={styles['wrapper']}>
        <div className={styles['marquee']}>
          {/* <Image
            src={'/assets/marquee.svg'}
            alt="icon"
            width="20"
            height="20"
            className="mr-2"
          /> */}
          <MarqueeUI className="w-full h-5">
            {data &&
              data.map((item, index) => {
                return (
                  <div onClick={() => openPopup(index)} key={item.id}>
                    {item.title}
                  </div>
                )
              })}
          </MarqueeUI>
          {/* <MarqueeCom
            fade={false}
            direction="left"
            reverse={false}
            pauseOnHover={false}
            className="w-full h-5"
            innerClassName="flex justify-around shrink-0 animate-marquee-left flex-row gap-[3rem]"
          >
            {data &&
              data.map((item) => {
                return <div key={item.id}>{item.title}</div>
              })}
          </MarqueeCom> */}
        </div>
        {/* <div className={styles['service']} onClick={handleChatwoot}>
          <Image
            src={'/assets/support.svg'}
            alt="icon"
            width="16"
            height="15"
          />
        </div> */}
      </div>
    </div>
  )
}

export default Marquee
