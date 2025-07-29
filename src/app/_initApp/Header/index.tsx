import Link from 'next/link'
import {
  Authentication,
  useAuthenticate,
  LoginStatus,
} from '@/hp/component/Authenticate'
import Balance from '@/app/_initApp/Header/balance'
import { useRouter, usePathname } from 'next/navigation'
import Image from 'next/image'
import Cookies from 'js-cookie'
import { useLocale } from '@/hp/component/Locale'
import './styles.scss'
import { useGame } from '@/app/home/utils/useGame'
import { SSRQuery } from '@/hp/controller/homePage/withSSRData'
import Breadcrumbs from '@/components/Breadcrumbs'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { GameIds } from '@/hp/type'
import { IGameInfosResponse } from '@/hp/service/game/types'

const navItems = [
  { key: 'global.navigation.frontpage', href: '/home', id: 'home' },
  // { key: 'global.navigation.physical', href: '/#', id: 'sport' },
  {
    key: 'global.navigation.discount',
    href: '/promotion',
    id: 'promotion',
  },
  {
    key: 'global.navigation.order',
    href: '/order?day=0&status=2',
    id: 'history',
    isLogin: true,
  },
  {
    key: 'global.navigation.myinfo',
    href: '/profile',
    id: 'profile',
    isLogin: true,
  },
]

export default function Header() {
  const { loginStatus } = useAuthenticate()
  const t = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const { data: gamesInfo } = SSRQuery.useGameInfos()
  const isLogin = loginStatus === LoginStatus.LOGGED_IN

  const { handleEnterGame } = useGame((game) => {})
  const [imageSrc, setImageSrc] = useState('/assets/home/home-reg.png')
  const [imageSize, setImageSize] = useState({ width: 36, height: 36 })
  const [hoveredNavItem, setHoveredNavItem] = useState<string | null>(null)
  const [leavingNavItem, setLeavingNavItem] = useState<string | null>(null)
  const [sortedGamesInfo, setSortedGamesInfo] = useState(gamesInfo || [])
  const [currentGameInfo, setCurrentGameInfo] =
    useState<IGameInfosResponse | null>(null)
  const [hoveredGameInfo, setHoveredGameInfo] =
    useState<IGameInfosResponse | null>(null)
  const { currentTab, setCurrentTab } = useGameContext()
  const [showSubGameCategory, setShowSubGameCategory] = useState(false)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (gamesInfo) {
      const sortedGames = [...gamesInfo].sort((a, b) => a.sort - b.sort)
      setSortedGamesInfo(sortedGames)
    }
  }, [gamesInfo])

  const handleLogoClick = () => {
    if (process.env.NEXT_PUBLIC_ENV === 'production') {
      router.push('/')
    } else {
      const currentLang = Cookies.get('lang')
      if (currentLang === 'zh-CN') {
        Cookies.set('lang', 'vi-VN')
      } else {
        Cookies.set('lang', 'zh-CN')
      }
      window.location.href = '/'
    }
  }

  const handleNavClick = (item: (typeof navItems)[number]) => () => {
    if (item.id === 'sport') {
      const main_sport = gamesInfo
        ?.find((item) => item.id === 1)
        ?.gameInfos?.find((item) => item.id === 1)
      main_sport && handleEnterGame(main_sport)
    }
  }

  const getTabImg = (id: number) => {
    const mapper: { [key: number]: string } = {
      [GameIds.Sports]: '1',
      [GameIds.Casino]: '2',
      [GameIds.Chess]: '3',
      [GameIds.Slot]: '4',
      [GameIds.Lottery]: '5',
      [GameIds.ESports]: '6',
      [GameIds.Fishing]: '7',
      [GameIds.Cockfighting]: '8',
    }
    const name = mapper[id]
    const suffix =
      (currentGameInfo && currentGameInfo?.id === id) ||
      (hoveredGameInfo && hoveredGameInfo?.id === id)
        ? '-sel'
        : ''

    return (
      <Image
        src={`/assets/header/category/cate${name}${suffix}.png`}
        alt={name}
        width="24"
        height="24"
      />
    )
  }

  const toGameCenter = (data: any) => {
    setCurrentGameInfo(data)
    setHoveredGameInfo(null)
    setShowSubGameCategory(true)
    router.push(`/home/gameSelector?gameId=${data.id}`)
    setCurrentTab(String(data.id))

    clickTimeoutRef.current = setTimeout(() => {
      if (!hoveredGameInfo) {
        setHoveredGameInfo(null)
        setShowSubGameCategory(false)
      }
    }, 500)

    // if (data.id === 4) {
    //   hoverTimeoutRef.current = setTimeout(() => {
    //     setHoveredGameInfo(null)
    //     setCurrentGameInfo(null)
    //     setShowSubGameCategory(false)
    //   }, 2000)
    // }
  }

  const handleMouseEnter = (game: IGameInfosResponse) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
    }

    setHoveredGameInfo(game)
    setShowSubGameCategory(true)
  }

  const handleMouseLeave = () => {
    if (currentGameInfo && hoveredGameInfo) {
      setHoveredGameInfo(null)
    } else {
      hoverTimeoutRef.current = setTimeout(() => {
        setHoveredGameInfo(null)
        setShowSubGameCategory(false)
      }, 500)
    }
  }

  const handleSubGameCategoryMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
    }
  }

  const handleSubGameCategoryMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredGameInfo(null)
      setCurrentGameInfo(null)
      setShowSubGameCategory(false)
    }, 500)
  }

  const handleNavMouseLeave = (item: string) => {
    setHoveredNavItem(null)
    setLeavingNavItem(item)
    setTimeout(() => {
      setLeavingNavItem(null)
    }, 200)
  }

  return (
    <header className="header">
      <div className="container">
        <div className="nav-warp">
          <div className="flex items-center">
            <div
              className="mr-8 cursor-pointer w-[85px] h-[40px] relative"
              onClick={() => handleLogoClick()}
            >
              <Image
                src="/assets/logo.png"
                alt="LOGO"
                fill
                className="breathing-image"
              />
            </div>
            <nav>
              <ul className="nav-list">
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.href.replace(/\?.*$/, '') ||
                    (item.id === 'home' &&
                      (pathname === '/' || pathname === '/home/gameSelector'))
                  const isHovered = hoveredNavItem === item.id
                  const isLeaving = leavingNavItem === item.id

                  return (
                    <li
                      key={item.id}
                      className={`nav-item ${isActive ? 'active' : ''} ${isHovered && !isActive ? 'focus' : ''} ${isLeaving && !isActive ? 'focus-leave' : ''}`}
                      onClick={handleNavClick(item)}
                      onMouseEnter={() => setHoveredNavItem(item.id)}
                      onMouseLeave={() => handleNavMouseLeave(item.id)}
                    >
                      <Link
                        href={
                          item.isLogin
                            ? isLogin
                              ? item.href
                              : '/login'
                            : item.href
                        }
                        className={`nav-item`}
                      >
                        <div className="nav-icon">
                          <Image
                            src={
                              isActive || isHovered
                                ? `/assets/header/${item.id}_logo_active.svg`
                                : `/assets/header/${item.id}_logo.svg`
                            }
                            alt={`${item.id} Icon`}
                            fill
                          />
                        </div>
                        <div className="nav-text">
                          {/*{t(item.key).toLocaleUpperCase()}*/}
                          {t(item.key)}
                        </div>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          <Authentication
            deny={() => (
              <div className="button-wrap">
                <button
                  className="button login"
                  onClick={() => router.push('/login')}
                >
                  {t('login.title')}
                </button>
                <button
                  className="button register"
                  onClick={() => {
                    router.push('/register')
                  }}
                  onMouseEnter={() => {
                    setImageSrc('/assets/home/home-reg-selected.png')
                    setImageSize({ width: 48, height: 48 })
                  }}
                  onMouseLeave={() => {
                    setImageSrc('/assets/home/home-reg.png')
                    setImageSize({ width: 36, height: 36 })
                  }}
                >
                  <div className="image-container">
                    <Image
                      className="reg-image"
                      src={imageSrc}
                      alt=""
                      width={imageSize.width}
                      height={imageSize.height}
                    />
                  </div>
                  <span className="reg-text">{t('register.register')}</span>
                </button>
              </div>
            )}
            allow={({ user }) => (
              <div className="flex align-center">
                <div className="user-info">
                  {user.userName}
                  <div className="vip-box ml-3 mr-3">V{user.vipLevel}</div>
                </div>
                <Balance userId={user.id} />
              </div>
            )}
          />
        </div>
        <Breadcrumbs />
      </div>
      {(pathname === '/' ||
        pathname === '/home' ||
        pathname === '/home/gameSelector') && (
        <div className="game-categories">
          <div className="tabs-list">
            {sortedGamesInfo?.map((game) => (
              <div
                key={game.id}
                className={`tabs-trigger ${currentGameInfo && currentGameInfo?.id === game.id ? 'active' : ''} ${hoveredGameInfo && hoveredGameInfo?.id === game.id ? 'mouse' : ''}`}
                onMouseEnter={() => handleMouseEnter(game)}
                onMouseLeave={handleMouseLeave}
                onClick={() => {
                  toGameCenter(game)
                }}
              >
                <span className="trigger-icon">{getTabImg(game.id)}</span>
                <span className="trigger-text">{game.name}</span>
              </div>
            ))}
          </div>
          {(currentGameInfo || hoveredGameInfo) && showSubGameCategory && (
            <div
              className="sub-game-category-container"
              onMouseEnter={handleSubGameCategoryMouseEnter}
              onMouseLeave={handleSubGameCategoryMouseLeave}
            >
              {/*{currentGameInfo?.id !== 4 && (*/}
              <SubGameCategory gamesInfo={currentGameInfo || hoveredGameInfo} />
              {/*)}*/}
            </div>
          )}
        </div>
      )}
    </header>
  )
}

import React, { createContext, useContext } from 'react'
import SubGameCategory from '@/app/home/components/SubCategory'

interface GameContextProps {
  currentTab: string
  setCurrentTab: (tab: string) => void
}

const GameContext = createContext<GameContextProps | undefined>(undefined)

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currentTab, setCurrentTab] = useState<string>('0')

  return (
    <GameContext.Provider value={{ currentTab, setCurrentTab }}>
      {children}
    </GameContext.Provider>
  )
}

export const useGameContext = () => {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGameContext')
  }
  return context
}
