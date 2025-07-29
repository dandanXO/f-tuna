'use client'
import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { SSRQuery } from '@/hp/controller/homePage/withSSRData'
import { IGameInfo } from '@/hp/service/game/types'
import BannerCarousel from './components/BannerCarousel'
import SubGameModal from './components/SubGameModal'
import { useGame } from './utils/useGame'

import { EmblaOptionsType } from 'embla-carousel'
import HomeDialog from './components/Dialog'
import './homePage.scss'
import GameTypeList from './GameTypeList/GameTypeList'
import VideoEleUI from './videoEle/VideoEleUI'
import BannerUI from './Banner/BannerUI'
import TutorialUI from './TutorialUI/TutorialUI'
import DownloadAppUI from './DownloadApp/DownloadAppUI'
import { getDomainCheck } from '@/hp/service/common'
import { DomainCheckStatus } from '@/hp/service/common/types'

const OPTIONS: EmblaOptionsType = {
  loop: true,
}

function HomePage() {
  const [currentGame, setCurrentGame] = useState<number | null>(null)
  const [currentGameTitle, setCurrentTitle] = useState<string>('')
  const [isFirstRegistration, setIsFirstRegistration] = useState(false)
  const { data: banners } = SSRQuery.useBanner()
  const { data: gamesInfo } = SSRQuery.useGameInfos()
  const router = useRouter()
  const searchParams = useSearchParams()

  const firstRegistration = searchParams.get('firstRegistration')

  const openModal = (gameInfo: IGameInfo) => {
    setCurrentGame(gameInfo.id)
    setCurrentTitle(gameInfo.name ? gameInfo.name : '')
  }
  const { handleEnterGame } = useGame(openModal)

  const handleGameSelector = (gameInfo: IGameInfo) => {
    handleEnterGame(gameInfo)
  }

  const handleCloseModal = () => {
    setCurrentGame(null)
    setCurrentTitle('')
  }

  const handleCloseDialog = () => {
    setIsFirstRegistration(false)
    router.replace('/')
  }

  const handleAgentCode = async () => {
    const codeKey = 'vipCode'
    // 保存通过链接带入的代理code 专属域名后面有跟代理code vipxxx 时，需要按普通域名进行处理
    if (/\/vip\d+/.test(window.location.pathname)) {
      const code = window.location.pathname.split('/').pop() || ''
      localStorage.setItem(codeKey, code)
    } else {
      localStorage.removeItem(codeKey)

      // 本地无缓存代理的code才进行专属域名code获取，防止切换路由时被覆盖
      if (!localStorage.getItem(codeKey)) {
        const domain = window.location.hostname
        const { data } = await getDomainCheck({ domain })
        const { linkCode, exclusiveStatus } = data
        // 如果该主域名是专属域名，且存在linkCode，则设置linkCode
        if (
          exclusiveStatus === DomainCheckStatus.Exclusive &&
          linkCode &&
          linkCode.length > 0
        ) {
          localStorage.setItem(codeKey, linkCode)
        }
      }
    }
  }

  useEffect(() => {
    handleAgentCode()
  }, [])

  useEffect(() => {
    if (firstRegistration) {
      setIsFirstRegistration(true)
    }
  }, [firstRegistration])

  return (
    <div className="homePageContainer">
      <HomeDialog
        open={isFirstRegistration}
        handleCloseDialog={handleCloseDialog}
      />

      {/* <Authentication allow={({ user }) => <Download />} /> */}
      {/* <Download /> */}
      <SubGameModal
        currentGame={currentGame}
        currentGameTitle={currentGameTitle}
        handleCloseModal={handleCloseModal}
        handleGameSelector={handleGameSelector}
      />
      <BannerCarousel banners={banners} options={OPTIONS} />
      {/*<GameTypeList />*/}
      <VideoEleUI />
      <BannerUI />
      <TutorialUI />
      <DownloadAppUI />
      {/* <GameSelector
        gamesInfo={gamesInfo}
        handleGameSelector={handleGameSelector}
      /> */}
    </div>
  )
}

export default HomePage
