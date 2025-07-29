'use client'
import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { IGameInfosResponse, IGameInfo } from '@/hp/service/game/types'
import { useLocale } from '@/hp/component/Locale'
import './index.scss'
import { useSearchParams } from 'next/navigation'
import { getGameImgUrl } from '@/app/utils'
import { getMaintainTime } from '@/hp/utils/gameUtils'
import { toast } from 'react-hot-toast'
import { useGame } from '@/app/home/utils/useGame'
import SubGameModal from '@/app/home/components/SubGameModal'

const SubGameCategory = ({
  gamesInfo,
}: {
  gamesInfo: IGameInfosResponse | undefined
}) => {
  const t = useLocale()
  const searchParams = useSearchParams()
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [currentGame, setCurrentGame] = useState<number | null>(null)
  const [currentGameTitle, setCurrentTitle] = useState<string>('')

  const getLogoImg = (gameInfo: IGameInfo, type: number) => {
    return gameInfo.logoList
      ? getGameImgUrl(gameInfo.logoList, type)
      : undefined
  }

  const getGameTag = (indexInfo: number) => {
    return {
      1: t('home.game.comingSoon'),
      2: t('home.game.new'),
      3: t('home.game.recommend'),
    }[indexInfo]
  }

  const handleGameSelector = (gameInfo: IGameInfo) => {
    // if (getMaintainTime(gameInfo)) {
    //   toast(t('home.game.maintenanceToast'))
    // } else {
    //   handleEnterGame(gameInfo)
    // }
    handleEnterGame(gameInfo)
  }

  const openModal = (gameInfo: IGameInfo) => {
    //todo
    setCurrentGame(gameInfo.id)
    setCurrentTitle(gameInfo.name ? gameInfo.name : '')
  }
  const { handleEnterGame } = useGame(openModal)

  const handleCloseModal = () => {
    setCurrentGame(null)
    setCurrentTitle('')
  }

  return (
    <>
      <div className="sub-category-warp">
        <div className="container">
          {gamesInfo &&
            gamesInfo?.gameInfos &&
            gamesInfo?.gameInfos.length > 0 && (
              <ul className="category-content">
                {gamesInfo?.gameInfos?.map((gameInfo) => (
                  <li
                    className="category-item"
                    key={gameInfo.id}
                    onClick={() => {
                      handleGameSelector(gameInfo)
                    }}
                    onMouseEnter={() => setHoveredItem(String(gameInfo.id))}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <Image
                      quality={100}
                      fill
                      src={
                        hoveredItem === String(gameInfo.id)
                          ? getLogoImg(gameInfo, 6)
                          : getLogoImg(gameInfo, 5)
                      }
                      alt="category"
                      unoptimized
                    />
                  </li>
                ))}
              </ul>
            )}
        </div>
      </div>
      <SubGameModal
        currentGame={currentGame}
        currentGameTitle={currentGameTitle}
        handleCloseModal={handleCloseModal}
        handleGameSelector={handleGameSelector}
      />
    </>
  )
}

export default SubGameCategory
