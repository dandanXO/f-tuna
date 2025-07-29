import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogClose,
} from '@radix-ui/react-dialog'
import { Cross2Icon } from '@radix-ui/react-icons'
import { useInView } from 'react-intersection-observer'
import { Tabs, TabsList, TabsTrigger } from '@radix-ui/react-tabs'
import { useInfiniteQuery } from '@tanstack/react-query'
import { getChildGameInfos } from '@/hp/service/game'
import { useLocale } from '@/hp/component/Locale'
import { IGameInfo } from '@/hp/service/game/types'
import { getGameImgUrl } from '@/app/utils'
import './styles.scss'

const renderEmptyImage = () => (
  <div
    className={`w-[96px] h-[96px] flex justify-center items-center bg-[#27272a] rounded-[25%]`}
  />
)

const GameShowcase = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full h-[500px] max-h-[500px] overflow-auto p-4 GameShowcaseContainer">
      {children}
    </div>
  )
}

// 不確定是否需要加載動畫
const LoadingIndicator = () => (
  <div className="w-full h-[500px] max-h-[500px] flex justify-center items-center">
    {/* <div
      className="w-8 h-8 border-4 border-blue-500 border-dashed rounded-full animate-spin"
      style={{
        borderTopColor: 'transparent',
      }}
    ></div> */}
  </div>
)

const SubGameModal = ({
  currentGameTitle,
  currentGame,
  handleCloseModal,
  handleGameSelector,
}: {
  currentGameTitle: string
  currentGame: number | null
  handleCloseModal: () => void
  handleGameSelector: (game: IGameInfo) => void
}) => {
  const t = useLocale()
  const [categoryId, setCategoryId] = useState<string>('all')
  const [gameName, setGameName] = useState<string>('')
  const [searchGameName, setSearchGameName] = useState<string>('')
  const [gameCategories, setGameCategories] = useState<any[]>([])
  const { ref, inView } = useInView()
  const { data, isLoading, isError, fetchNextPage } = useInfiniteQuery({
    queryKey: ['childGameInfos', currentGame, categoryId, searchGameName],
    queryFn: ({ pageParam = 1 }) =>
      getChildGameInfos({
        current: pageParam,
        size: 24,
        parentGameId: currentGame as number,
        gameCategoryId: categoryId === 'all' ? undefined : Number(categoryId),
        gameName: searchGameName,
      }),
    initialPageParam: 1,
    enabled: !!currentGame,
    getPreviousPageParam: () => undefined,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage?.current ? lastPage.current + 1 : 1
      const pages = lastPage?.pages ? lastPage.pages : 1
      return nextPage > pages ? undefined : nextPage
    },
  })

  const handleSearch = () => {
    setSearchGameName(gameName)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch()
    }
  }

  useEffect(() => {
    if (gameName === '') {
      setSearchGameName('')
    }
  }, [gameName])

  useEffect(() => {
    if (inView) {
      fetchNextPage()
    }
  }, [fetchNextPage, inView])

  useEffect(() => {
    if (data?.pages[0]?.gameCategories) {
      setGameCategories(data.pages[0].gameCategories)
    }
  }, [data])

  const onClose = () => {
    setCategoryId('all')
    setGameCategories([])
    setGameName('')
    setSearchGameName('')
    handleCloseModal()
  }

  const isEmpty = data?.pages[0]?.total === 0

  return (
    <Dialog open={!!currentGame} onOpenChange={onClose}>
      <DialogContent
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 "
        style={{ zIndex: 99 }}
      >
        <div className="relative bg-white rounded w-[752px] max-w-full p-6 space-y-4">
          <DialogTitle className="text-lg font-bold">
            {currentGameTitle}
          </DialogTitle>
          <DialogClose asChild>
            <button
              className="bg-[#F5F5FA] text-violet11  absolute top-[10px] right-[10px] inline-flex h-[24px] w-[24px] appearance-none items-center justify-center rounded-full"
              aria-label="Close"
            >
              <Cross2Icon width={11} />
            </button>
          </DialogClose>
          {gameCategories.length > 0 && (
            <Tabs value={categoryId} onValueChange={setCategoryId}>
              <TabsList className="flex flex-wrap gap-6 items-center bg-[#282828] w-full m-h-[56px] rounded-[16px] p-3">
                <TabsTrigger
                  value="all"
                  className={`px-2 py-2 text-sm font-medium rounded-lg tab ${
                    categoryId === 'all' ? 'tab-active' : 'text-white'
                  }`}
                >
                  {t('global.all')}
                </TabsTrigger>
                {gameCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id.toString()}
                    className={`px-2 py-2 text-sm font-medium rounded-lg tab ${
                      category.id.toString() === categoryId
                        ? 'tab-active'
                        : 'text-white'
                    }`}
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          )}
          <div className="search w-full">
            <div className="relative w-full">
              <input
                type="text"
                placeholder={t('global.search')}
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full pl-4 pr-10 py-2 border rounded-md border-gray-300 focus:outline-none focus:border-gray-300  bg-[#F8F8F8]"
              />
              <button
                aria-label="Search"
                onClick={handleSearch}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-[#515158] hover:text-gray-700 focus:outline-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>
          </div>

          <GameShowcase>
            {isError && (
              <div className="w-full text-center">{t('global.noMore')}</div>
            )}
            {isEmpty && (
              <div className="w-full text-center">{t('global.noMore')}</div>
            )}
            {isLoading && <LoadingIndicator />}
            {data && data.pages && (
              <>
                <div className="grid grid-cols-5 gap-6">
                  {data.pages.map((page) => {
                    if (!page) return null
                    return page.records
                      .filter((game) => game.status === 0)
                      .map((game: IGameInfo) => {
                        const logo = game.logoList
                          ? getGameImgUrl(game.logoList, 1, 1)
                          : ''
                        return (
                          <div
                            key={game.id}
                            className="flex flex-col items-center cursor-pointer"
                            onClick={() => handleGameSelector(game)}
                          >
                            {logo && logo !== '/' ? (
                              <div className="w-[96px] h-[96px] relative">
                                <Image
                                  src={logo}
                                  unoptimized
                                  alt={`${game.name} Logo`}
                                  fill
                                  className="rounded-[25%]"
                                />
                              </div>
                            ) : (
                              renderEmptyImage()
                            )}
                            <div className="w-[90px] mt-2 text-center text-sm font-medium break-words">
                              {game.name}
                            </div>
                          </div>
                        )
                      })
                  })}
                </div>
                <div ref={ref}>
                  {/* {isFetchingNextPage ?? <LoadingIndicator />}  不確定是否需要*/}
                </div>
              </>
            )}
          </GameShowcase>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default SubGameModal
