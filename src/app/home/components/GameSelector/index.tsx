'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { IGameInfosResponse, IGameInfo } from '@/hp/service/game/types'
import { GameIds } from '@/hp/type'
import { Tabs, TabsList, TabsTrigger } from '@radix-ui/react-tabs'
import GameItemCard from './gameItem'
import { useLocale } from '@/hp/component/Locale'
import styles from './styles.module.scss'
import { cn } from '@/lib/utils'
import { useSearchParams } from 'next/navigation'

const getTabImg = (id: number) => {
  const mapper: { [key: number]: string } = {
    [GameIds.Sports]: 'sports',
    [GameIds.Casino]: 'casino',
    [GameIds.Chess]: 'bordgame',
    [GameIds.Slot]: 'slots',
    [GameIds.Lottery]: 'lottery',
    [GameIds.ESports]: 'e-sport',
    [GameIds.Fishing]: 'fishing',
    [GameIds.Cockfighting]: 'cockfighting',
  }
  const name = mapper[id]

  return (
    <Image
      src={`/assets/home/game/${name}.svg`}
      alt={name}
      width="24"
      height="24"
    />
  )
}

const GameSelector = ({
  gamesInfo,
  handleGameSelector,
  extraStyle = false,
  handleCurrentTab,
  currentTab,
}: {
  gamesInfo: IGameInfosResponse[] | undefined
  handleGameSelector: (gameInfo: IGameInfo) => void
  extraStyle?: boolean
  handleCurrentTab?: (tab: string) => void
  currentTab: string
}) => {
  const t = useLocale()
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState(currentTab || '0')
  const [currentName, setCurrentName] = useState('')
  const mapperName: { [key: number]: string } = {
    [GameIds.Sports]: t('global.sports'),
    [GameIds.ESports]: t('global.gaming'),
    [GameIds.Lottery]: t('global.lottery'),
    [GameIds.Casino]: t('global.realPerson'),
    [GameIds.Fishing]: t('global.fishing'),
    [GameIds.Slot]: t('global.electronic'),
    [GameIds.Chess]: t('global.cards'),
    [GameIds.Cockfighting]: t('global.cockfighting'),
  }
  const ref = useRef<HTMLDivElement>(null)

  const currentGames = gamesInfo
    ? gamesInfo.find((game) => String(game.id) === activeTab)?.gameInfos
    : []

  useEffect(() => {
    if (!!searchParams?.get('gameId') && activeTab === '0') {
      setActiveTab(searchParams.get('gameId') || '')
      handleCurrentTab && handleCurrentTab(searchParams.get('gameId') || '')
    } else if (gamesInfo && gamesInfo.length > 0 && activeTab === '0') {
      setActiveTab(String(gamesInfo[0].id))
      handleCurrentTab && handleCurrentTab(String(gamesInfo[0].id))
    }
    if (activeTab && gamesInfo) {
      const currentGame = gamesInfo.find(
        (game) => String(game.id) === activeTab
      )
      setCurrentName(currentGame?.name || '')
    }
  }, [activeTab, gamesInfo, searchParams])

  useEffect(() => {
    // 当外部 currentTab 变化时，更新 activeTab
    if (currentTab && currentTab !== activeTab) {
      setActiveTab(currentTab)
    }
  }, [currentTab])

  const changeTab = (tab: string) => {
    setActiveTab(tab)
    handleCurrentTab && handleCurrentTab(tab)
  }

  const gameTypeTextDirections = {
    [String(GameIds.Casino)]: 'Các sảnh live casino trên AB77',
    [String(GameIds.Lottery)]: 'Các sảnh xổ số trên AB77',
    [String(GameIds.Sports)]: 'Các sảnh thể thao trên AB77',
    [String(GameIds.Chess)]: 'Các sảnh game bài trên AB77',
    [String(GameIds.Slot)]: 'Các sảnh slots trên AB77',
    [String(GameIds.Cockfighting)]: 'Các sảnh đá gà trên AB77',
    [String(GameIds.Fishing)]: 'Các sảnh bắn cá trên AB77',
    [String(GameIds.ESports)]: 'Các sảnh E-Sport trên AB77',
  }

  useEffect(() => {
    if (window.scrollY > 0) {
      ref.current?.classList.add(styles['sticky-supported'])
    } else {
      ref.current?.classList.remove(styles['sticky-supported'])
    }
    if (!ref.current) return

    const handleScroll = () => {
      if (window.scrollY > 50) {
        ref.current?.classList.add(styles['sticky-supported'])
      } else {
        ref.current?.classList.remove(styles['sticky-supported'])
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className={styles['gameSelectorLayout']}>
      <div className={styles['gameContainer']}>
        <div className={styles['gameTypeText']}>
          <p className={styles['gameTypeTextTitle']}>
            {currentName?.toLocaleUpperCase()}
          </p>
          <p className={styles['gameTypeTextDirections']}>
            {gameTypeTextDirections[activeTab]}
          </p>
        </div>

        {currentGames && currentGames.length > 0 && (
          <ul className={styles['GameCardContent']}>
            {currentGames?.map((gameInfo) => (
              <GameItemCard
                key={gameInfo.id}
                item={gameInfo}
                handleGameSelector={handleGameSelector}
              />
            ))}
          </ul>
        )}

        {/*{currentGames && currentGames.length > 2 ? (*/}
        {/*  <ul className={styles['GameCardContent']}>*/}
        {/*    {currentGames?.map((gameInfo) => (*/}
        {/*      <GameItemCard*/}
        {/*        key={gameInfo.id}*/}
        {/*        item={gameInfo}*/}
        {/*        handleGameSelector={handleGameSelector}*/}
        {/*      />*/}
        {/*    ))}*/}
        {/*  </ul>*/}
        {/*) : (*/}
        {/*  <ul className={`w-full flex justify-center`}>*/}
        {/*    {currentGames?.map((gameInfo) => (*/}
        {/*      <div key={gameInfo.id} className="w-[33%] m-2">*/}
        {/*        <GameItemCard*/}
        {/*          item={gameInfo}*/}
        {/*          handleGameSelector={handleGameSelector}*/}
        {/*        />*/}
        {/*      </div>*/}
        {/*    ))}*/}
        {/*  </ul>*/}
        {/*)}*/}
      </div>
    </div>
  )
}

export default GameSelector
