'use client'
import React, { useEffect, useState } from 'react'
import './index.scss'
import { SSRQuery } from '@/hp/controller/homePage'
import { EmblaOptionsType } from 'embla-carousel'
import GameSelector from '../components/GameSelector'
import { IGameInfo } from '@/hp/service/game/types'
import { useGame } from '../utils/useGame'
import SubGameModal from '../components/SubGameModal'
import { GameIds } from '@/hp/type/index'
import { useSearchParams } from 'next/navigation'
import { useGameContext } from '@/app/_initApp/Header/index'

const OPTIONS: EmblaOptionsType = {
  loop: true,
}
const currentGameBanner = [
  {
    id: GameIds.Casino,
    code: 'LIVE',
    url: '/gameSelector/LIVE.png',
  },
  {
    id: GameIds.Lottery,
    code: 'LOTTERY',
    url: '/gameSelector/LOTTERY.png',
  },
  {
    id: GameIds.Sports,
    code: 'SPORTS',
    url: '/gameSelector/SPORTS.png',
  },
  {
    id: GameIds.Chess,
    code: 'BOARD_GAME',
    url: '/gameSelector/BOARD_GAME.png',
  },
  {
    id: GameIds.Slot,
    code: 'SLOTS',
    url: '/gameSelector/SLOTS.png',
  },
  {
    id: GameIds.Cockfighting,
    code: 'COCK_FIGHT',
    url: '/gameSelector/COCK_FIGHT.png',
  },
  {
    id: GameIds.Fishing,
    code: 'FISH',
    url: '/gameSelector/FISH.png',
  },
  {
    id: GameIds.ESports,
    code: 'E_SPORTS',
    url: '/gameSelector/E_SPORTS.png',
  },
]

const GameSelectorPage = () => {
  const { data: banners } = SSRQuery.useBanner()
  const { data: gamesInfo } = SSRQuery.useGameInfos()
  const searchParams = useSearchParams()
  // const [currentTab, setCurrentTab] = useState<string>('0')
  const [bannerUrl, setBannerUrl] = useState('')
  const [currentGame, setCurrentGame] = useState<number | null>(null)
  const [currentGameTitle, setCurrentTitle] = useState<string>('')
  const { currentTab, setCurrentTab } = useGameContext()

  const openModal = (gameInfo: IGameInfo) => {
    setCurrentGame(gameInfo.id)
    setCurrentTitle(gameInfo.name ? gameInfo.name : '')
  }
  const { handleEnterGame } = useGame(openModal)

  const handleGameSelector = (gameInfo: IGameInfo) => {
    handleEnterGame(gameInfo)
  }

  useEffect(() => {
    const gameId = searchParams.get('gameId')
    if (gameId) {
      setCurrentTab(gameId)
    }
  }, [searchParams])

  const handleCloseModal = () => {
    setCurrentGame(null)
    setCurrentTitle('')
  }

  useEffect(() => {
    if (!!currentTab) {
      currentGameBanner.forEach((item) => {
        if (String(item.id) === currentTab) {
          setBannerUrl(item.url)
        }
      })
    }
  }, [currentTab, gamesInfo])

  return (
    <div className="game-selector-container">
      <SubGameModal
        currentGame={currentGame}
        currentGameTitle={currentGameTitle}
        handleCloseModal={handleCloseModal}
        handleGameSelector={handleGameSelector}
      />
      <div
        className="game-selector-banner"
        style={{ background: `url(${bannerUrl}) no-repeat center / cover` }}
      ></div>
      <div className="game-selector-box">
        <GameSelector
          gamesInfo={gamesInfo}
          handleGameSelector={handleGameSelector}
          extraStyle
          handleCurrentTab={setCurrentTab}
          currentTab={currentTab}
        />
      </div>
    </div>
  )
}

export default GameSelectorPage
