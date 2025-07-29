'use client'
import React, { useEffect, useState } from 'react'
import './index.scss'
// import Image from 'next/image'
// import { useAuthenticate } from '@/hp/component/Authenticate'
// import { useRouter } from 'next/navigation'
// import ReactPlayer from 'react-player/lazy'
// import { useState, useEffect } from 'react'
import LiveVideo from '../components/Live'
import { SSRQuery } from '@/hp/controller/homePage/withSSRData'
import LoadingELe from './LoadingEle/LoadingELe'
import RibAnimate from '@/app/home/GameTypeList/RibAnimate'
// import { EventRecommendResponse } from '@/hp/service/live/type'
// import dayjs from 'dayjs'
// import { openWindowAsync } from '../utils'

const VideoEleUI = () => {
  const { data: liveMatch } = SSRQuery.useLiveMatch()
  const [isSuccess, setIsSuccess] = useState(false)
  useEffect(() => {
    if (!!liveMatch?.data) {
      setIsSuccess(true)
    }
  }, [liveMatch?.data])

  // const router = useRouter()
  // const { user } = useAuthenticate()
  // const [isClient, setIsClient] = useState(false)
  // const [isFull, setIsFull] = useState(false)
  // const { data: eventData } = SSRQuery.useEventRecommend()

  // // 赛事链接
  // const eventLink = (item: EventRecommendResponse) => {
  //   if (!!user) {
  //     // !!item.matchVideoUrl && window.open(item.matchVideoUrl, '_blank')
  //     // openWindowAsync(item.matchVideoUrl)
  //   } else {
  //     router.push('/login')
  //   }
  // }
  // useEffect(() => {
  //   setIsClient(true)
  // }, [])

  return (
    <div className="video-ele-container">
      {/* 关闭春节装饰 */}
      <img
        src="/assets/home/promo/decoration.png"
        alt="decoration"
        className="decoration-img"
      />
      {/* 注释掉动画 */}
      {/* <RibAnimate /> */}
      <div className="content">
        {isSuccess && <LiveVideo liveMatch={liveMatch?.data} />}
        {!isSuccess && <LoadingELe />}
        {/* <div className="left">
          <div className="title">
            <Image
              src="/assets/home/video/play-circle.svg"
              alt=""
              width={24}
              height={24}
            />
            Video mới nhất
          </div>
          <div className="video">
            {isClient && (
              <ReactPlayer
                width={'100%'}
                height={'100%'}
                url="/videos/ab77.mp4"
                controls
                playing
                volume={0.5}
                loop
                light={
                  <img
                    style={{ width: '100%' }}
                    src="https://img95.699pic.com/photo/40250/3647.jpg_wh300.jpg"
                    alt="img"
                  />
                }
              />
            )}
          </div>
        </div>
        <div className="right">
          <div className="title">
            <Image
              src="/assets/home/video/sparkles.svg"
              alt=""
              width={24}
              height={24}
            />
            Trận đấu thể thao nổi bật
          </div>
          <div className="list">
            {eventData?.map((item: EventRecommendResponse, index: number) => {
              return (
                <div
                  key={index}
                  className="listItem"
                  onClick={() => eventLink(item)}
                >
                  <div className="team">
                    <div className="left">
                      <div className="teamIcon">
                        <img src={item.homeTeam.teamPicUrl} alt="" />
                      </div>
                      <div className="teamName">{item.homeTeam.teamName}</div>
                    </div>
                    <div className="right">
                      <div className="teamIcon">
                        <img src={item.awayTeam.teamPicUrl} alt="" />
                      </div>
                      <div className="teamName">{item.awayTeam.teamName}</div>
                    </div>
                  </div>
                  <div className="time">
                    {dayjs(item.matchBeginTime).format(
                      'MM/DD/YYYY, hh:mmA (Z)'
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div> */}
      </div>
    </div>
  )
}

export default VideoEleUI
