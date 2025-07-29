'use client'
import { useLocale } from '@/hp/component/Locale'
import Image from 'next/image'
import React from 'react'

interface DirectionsProps {
  startTime: string
  endTime: string
  vipLevel: string
}
const Directions = (props: DirectionsProps) => {
  const t = useLocale()
  return (
    <div className="promo-directions">
      <div className="time">
        <Image
          alt="icon"
          src={'/promotion/details/timeSVG.svg'}
          width="20"
          height="20"
        />
        <span className="title">{t('promotion.detailsDesc.time')}</span>
        {props.startTime && props.endTime && (
          <span>
            {props.startTime} - {props.endTime}
          </span>
        )}
      </div>
      <div className="participants">
        <Image
          alt="icon"
          src={'/promotion/details/userSVG.svg'}
          width="20"
          height="20"
        />
        <span className="title">
          {t('promotion.detailsDesc.howToParticipate')}
        </span>
        <span>{props.vipLevel}</span>
      </div>
      <div className="platform">
        <Image
          alt="icon"
          src={'/promotion/details/blockSVG.svg'}
          width="20"
          height="20"
        />
        <span className="title">
          {t('promotion.detailsDesc.applicablePlatforms')}
        </span>
        <span>{t('promotion.detailsDesc.allPlatforms')}</span>
      </div>
    </div>
  )
}

export default Directions
