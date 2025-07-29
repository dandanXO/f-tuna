import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { IGameInfo } from '@/hp/service/game/types'
import { LocaleProvider } from '@/hp/component/Locale'
import GameSelector from '.'
import GameItemCard from './gameItem'
import langT from '@/locales/zh-CN'

const lang = langT as any

const mockGameInfos: IGameInfo[] = [
  {
    id: 1,
    name: 'Epic Soccer',
    channelGameCode: 'ES2024',
    channelId: 101,
    gameTypeId: 1,
    status: 0,
    walletType: 2,
    imgUrl: '/games/epic-soccer.png',
    hasChild: false,
    logoList: [
      { id: 1, url: '/logos/epic-soccer.png', description: 'Main Logo' },
    ],
    gameMtainInfo: {
      deviceType: [0, 2, 3],
      disableService: 1,
      endTime: 1693036800000,
      startTime: 1692940400000,
      status: 1,
    },
  },
  {
    id: 2,
    name: 'Cosmic Poker',
    channelGameCode: 'CP2024',
    channelId: 102,
    gameTypeId: 7,
    status: 1,
    walletType: 1,
    imgUrl: '/games/cosmic-poker.png',
    hasChild: true,
    logoList: [
      { id: 2, url: '/logos/cosmic-poker.png', description: 'Main Logo' },
    ],
  },
  {
    id: 3,
    name: 'Aqua Adventure',
    channelGameCode: 'AA2024',
    channelId: 103,
    gameTypeId: 5,
    status: 0,
    walletType: 2,
    imgUrl: '/games/aqua-adventure.png',
    hasChild: false,
    logoList: [
      { id: 3, url: '/logos/aqua-adventure.png', description: 'Main Logo' },
    ],
    gameMtainInfo: {
      deviceType: [1, 2],
      disableService: 1,
      endTime: 1693036800000,
      startTime: 1692940400000,
      status: 0,
    },
  },
  {
    id: 4,
    name: 'Digital Derby',
    channelGameCode: 'DD2024',
    channelId: 104,
    gameTypeId: 2,
    status: 0,
    walletType: 1,
    imgUrl: '/games/digital-derby.png',
    hasChild: true,
    logoList: [
      { id: 4, url: '/logos/digital-derby.png', description: 'Main Logo' },
    ],
  },
]

type Lang = {
  [k: string]: string
}

describe('GameItemCard', () => {
  const handleGameSelector = vi.fn()

  it('renders the gameItem', () => {
    render(
      <LocaleProvider lang={lang}>
        <GameItemCard
          item={mockGameInfos[1]}
          handleGameSelector={handleGameSelector}
        />
      </LocaleProvider>
    )
    const gameItem = screen.getByTestId('game-item')
    expect(gameItem).toBeInTheDocument()
  })

  it('calls handleGameSelector when clicked', () => {
    render(
      <LocaleProvider lang={lang}>
        <GameItemCard
          item={mockGameInfos[1]}
          handleGameSelector={handleGameSelector}
        />
      </LocaleProvider>
    )
    const gameItem = screen.getByTestId('game-item')
    fireEvent.click(gameItem)
    expect(handleGameSelector).toHaveBeenCalled()
  })

  it('getMaintainInfo 返回 true，则渲染维护时间', () => {
    render(
      <LocaleProvider lang={lang}>
        <GameItemCard
          item={mockGameInfos[0]}
          handleGameSelector={handleGameSelector}
        />
      </LocaleProvider>
    )
    const maintenanceTime = screen.getByText('08.25 13:13~08.26 16:00')
    expect(maintenanceTime).toBeInTheDocument()
  })

  it('renders the logo image if logoList is provided', () => {
    render(
      <LocaleProvider lang={lang}>
        <GameItemCard
          item={mockGameInfos[1]}
          handleGameSelector={handleGameSelector}
        />
      </LocaleProvider>
    )
    const logoImage = screen.getByAltText('logo-image')
    expect(logoImage).toBeInTheDocument()
  })

  // it('renders the box image if logoList is provided', () => {
  //   render(
  //     <LocaleProvider lang={lang}>
  //       <GameItemCard
  //         item={mockGameInfos[2]}
  //         handleGameSelector={handleGameSelector}
  //       />
  //     </LocaleProvider>
  //   )
  //   const boxImage = screen.getByAltText('box-img')
  //   expect(boxImage).toBeInTheDocument()
  // })

  it('renders the game tag if activeIndexInfo is provided', () => {
    // todo: implement this test
  })
})
describe('GameSelector', () => {
  const gamesInfo = [
    {
      id: 1,
      code: 'FISH',
      name: 'FISH',
      gameInfos: [
        { id: 1, name: 'Game 1', hasChild: false, gameTypeId: 1 },
        { id: 2, name: 'Game 2', hasChild: false, gameTypeId: 2 },
      ],
      gameTypeId: 1,
      hasChild: false,
    },
    {
      id: 4,
      code: 'SLOTS',
      name: 'SLOTS',
      gameTypeId: 1,
      gameInfos: [
        { id: 3, name: 'Game 3', hasChild: false, gameTypeId: 1 },
        { id: 4, name: 'Game 4', hasChild: false, gameTypeId: 2 },
        { id: 5, name: 'Game 5', hasChild: false, gameTypeId: 3 },
      ],
      hasChild: false,
    },
  ]
  it('renders the game tabs', () => {
    render(
      <LocaleProvider lang={lang}>
        <GameSelector gamesInfo={gamesInfo} handleGameSelector={vi.fn()} />
      </LocaleProvider>
    )
    const fishTab = screen.getByText('体育')
    const slotsTab = screen.getByText('电子')
    expect(fishTab).toBeInTheDocument()
    expect(slotsTab).toBeInTheDocument()
  })

  it('should render the game list when a tab is clicked', async () => {
    render(
      <LocaleProvider lang={lang}>
        <GameSelector gamesInfo={gamesInfo} handleGameSelector={vi.fn()} />
      </LocaleProvider>
    )
    const slotsTab = screen.getByText('电子')
    // issue: https://github.com/radix-ui/primitives/issues/2034
    // 實作並非使用onclick而是mousedown，所以無法觸發
    const fishItems = screen.getAllByTestId('game-item')
    expect(fishItems).toHaveLength(2)
    fireEvent.mouseDown(slotsTab)
    const slotsItems = await screen.findAllByTestId('game-item')
    expect(slotsItems).toHaveLength(3)
  })
})
