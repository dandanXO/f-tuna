import React, { useCallback, useEffect, useMemo, useState } from 'react'
// import LottieLoading from '@/components/LottieLoading'
import { useLocale } from '@/hp/component/Locale'
import {
  useGameLoginMutation,
  useGetGameBalance,
  useSyncGameBalance,
} from '@/hp/querys/game'
import Image from 'next/image'
import styles from './styles/iframe.module.scss'

function GameIframe({ gameInfo }) {
  const t = useLocale()
  const [iframeSrc, setIframeSrc] = useState('')
  const [balance, setBalance] = useState(0)
  const { mutate: gameLogin } = useGameLoginMutation()
  const { mutate: getGameBalance } = useGetGameBalance()
  const { mutate: syncGameBalance, isError, isPending } = useSyncGameBalance()

  const commonParams = useMemo(
    () => ({
      channelId: gameInfo.channelId,
      gameType: gameInfo.gameTypeId,
      gameId: gameInfo.gameId,
    }),
    [gameInfo]
  )

  const getBalance = useCallback(async () => {
    try {
      const params = { ...commonParams }
      const { data } = await getGameBalance(params)
      setBalance(data.balance)
    } catch (e) {}
  }, [commonParams, getGameBalance])

  const enterGame = useCallback(async () => {
    const params = {
      ...commonParams,
      channelGameCode: gameInfo.channelGameCode,
    }
    const res = await gameLogin(params, {
      onSuccess: (data) => {
        const { loginUrl } = data.data
        if (loginUrl) {
          getBalance()
          setIframeSrc(loginUrl)
        }
      },
    })
    console.log('res:', res)
    return
    /* setLoading(false)
    if (loginUrl) {
      getBalance()
      setIframeSrc(loginUrl)
      setShowError(false)
      return
    }
    setShowError(true) */
  }, [commonParams, gameInfo.channelGameCode, gameLogin, getBalance])

  useEffect(() => {
    if (gameInfo && gameInfo.gameId) {
      enterGame()
    }
  }, [gameInfo, enterGame])

  const syncBalance = async () => {
    try {
      const params = { ...commonParams }
      const { data } = await syncGameBalance(params)
      setBalance(data.balance)
    } catch (e) {
      return Promise.reject()
    }
  }

  return (
    <>
      <div className={styles['game-iframe']}>
        {isError ? (
          <div className={styles['common-empty']}>
            <Image
              className={styles['emptyImage']}
              src="/assets/components/load_error.svg"
              alt=""
              width={100}
              height={100}
            />
            <div className={styles['empty-desc']}>
              <p>{t('global.noData')}</p>
            </div>
            <button onClick={enterGame} className={styles['common-btn']}>
              {t('global.reload')}
            </button>
          </div>
        ) : (
          <iframe src={iframeSrc} />
        )}
      </div>
      {/* {loading && <LottieLoading />} */}
    </>
  )
}

export default GameIframe
