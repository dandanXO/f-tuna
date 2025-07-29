import React, { useState } from 'react'
import './index.scss'
import Image from 'next/image'
import { useLocale } from '@/hp/component/Locale'
import { useRouter } from 'next/navigation'
import { SSRQuery } from '@/hp/controller/homePage'
import RibAnimate from './RibAnimate'
import { GameIds } from '@/hp/type/index'

//弃用
const GameTypeList = () => {
  const t = useLocale()
  const router = useRouter()
  const { data: gamesInfo } = SSRQuery.useGameInfos()
  const GameItem = [
    {
      img: '/assets/home/gametype/bg1.png',
      icon: '/assets/home/gametype/icon1.png',
      activeIcon: '/assets/home/gametype/activeIcon1.png',
      title: t('global.sports'),
      code: '',
      id: GameIds.Sports,
      name: '',
    },
    {
      img: '/assets/home/gametype/bg2.png',
      icon: '/assets/home/gametype/icon2.png',
      activeIcon: '/assets/home/gametype/activeIcon2.png',
      title: t('global.electronic'),
      code: '',
      id: GameIds.Slot,
      name: '',
    },
    {
      img: '/assets/home/gametype/bg3.png',
      icon: '/assets/home/gametype/icon3.png',
      activeIcon: '/assets/home/gametype/activeIcon3.png',
      title: t('global.realPerson'),
      code: '',
      id: GameIds.Casino,
      name: '',
    },
    {
      img: '/assets/home/gametype/bg4.png',
      icon: '/assets/home/gametype/icon4.png',
      activeIcon: '/assets/home/gametype/activeIcon4.png',
      title: t('global.fishing'),
      code: '',
      id: GameIds.Fishing,
      name: '',
    },
    {
      img: '/assets/home/gametype/bg5.png',
      icon: '/assets/home/gametype/icon5.png',
      activeIcon: '/assets/home/gametype/activeIcon5.png',
      title: t('global.gaming'),
      code: '',
      id: GameIds.ESports,
      name: '',
    },
    {
      img: '/assets/home/gametype/bg6.png',
      icon: '/assets/home/gametype/icon6.png',
      activeIcon: '/assets/home/gametype/activeIcon6.png',
      title: t('global.cards'),
      code: '',
      id: GameIds.Chess,
      name: '',
    },
    {
      img: '/assets/home/gametype/bg7.png',
      icon: '/assets/home/gametype/icon7.png',
      activeIcon: '/assets/home/gametype/activeIcon7.png',
      title: t('global.lottery'),
      code: '',
      id: GameIds.Lottery,
      name: '',
    },
    {
      img: '/assets/home/gametype/bg8.png',
      icon: '/assets/home/gametype/icon8.png',
      activeIcon: '/assets/home/gametype/activeIcon8.png',
      title: t('global.cockfighting'),
      code: '',
      id: GameIds.Cockfighting,
      name: '',
    },
  ]
  GameItem.forEach((item) => {
    const gameInfo = gamesInfo?.find((game) => game.id === item.id)
    if (gameInfo) {
      item.code = gameInfo.code
      item.name = gameInfo.name
    }
  })

  // GameItem按照gamesInfo的sort排序

  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const toGameCenter = (data: any) => {
    router.push(`/home/gameSelector?gameId=${data.id}`)
  }

  return (
    <div className="game-type-container">
      <div className="game-type-content">
        {GameItem.map((item, index) => (
          <div
            key={index}
            className="game-type-item"
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
            onClick={() => toGameCenter(item)}
          >
            <div className="bg">
              <Image src={item.img} alt="img" width={208} height={262} />
              <div className="icon">
                <Image
                  src={hoverIndex === index ? item.activeIcon : item.icon}
                  alt="icon"
                  width={72}
                  height={72}
                />
              </div>
            </div>
            <div className="title">
              {item.name}
              <Image
                src="/assets/home/gametype/right-icon.svg"
                alt="icon"
                width={24}
                height={24}
                className="right-icon"
              />
            </div>
          </div>
        ))}
      </div>
      {/*<RibAnimate />*/}
    </div>
  )
}
export default GameTypeList
