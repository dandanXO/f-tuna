'use client'
import React, { useEffect, useMemo, useState } from 'react'
import GameIframe from './iframe'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { useLocale } from '@/hp/component/Locale'
import { getMaintainInfo } from '@/app/utils'
import { useGameInfos } from '@/hp/controller/homePage'
import { getGameImgUrl } from '@/app/utils'

function SportsPage() {
  const router = useRouter()
  const t = useLocale()
  const [fbSportsParams, setFbSportsParams] = useState({})

  const { data, isFetched } = useGameInfos()

  const fbSports = useMemo(
    () =>
      data
        ?.map((v) => {
          const gameInfos = v.gameInfos?.map((v) => {
            const imgUrl = getGameImgUrl(v.logoList || [])
            const bigImgUrl = getGameImgUrl(v.logoList || [], 1)
            const activeIndexInfo = v.indexInfos?.find(
              (v) => v.indexInfo !== 0 && v.deviceType === 0
            )
            return { ...v, imgUrl, bigImgUrl, activeIndexInfo }
          })
          return { ...v, gameInfos }
        })
        .filter((v) => v.gameInfos?.length)
        ?.find((v) => v.id === 1)
        ?.gameInfos?.find((v) => v.id === 1),
    [data]
  )

  useEffect(() => {
    if (fbSports) {
      const maintainInfo = getMaintainInfo(fbSports)
      if (maintainInfo) {
        toast(t('home.game.maintenanceToast'))
        router.replace('/')
      } else {
        const newParams = {
          gameTypeId: fbSports.gameTypeId,
          gameId: fbSports.id,
          channelId: fbSports.channelId,
          channelGameCode: fbSports.channelGameCode,
          gameName: fbSports.name,
        }

        if (JSON.stringify(newParams) !== JSON.stringify(fbSportsParams)) {
          setFbSportsParams(newParams)
        }
      }
    } else if (isFetched) {
      toast(t('home.game.maintenanceToast'))
      router.replace('/')
    }
  }, [t, router, fbSportsParams, fbSports, isFetched])

  return (
    <div className="sports-page">
      <GameIframe gameInfo={fbSportsParams} />
    </div>
  )
}

export default SportsPage
