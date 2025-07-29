'use client'
import { useRouter } from 'next/navigation'
import { IGameInfo } from '@/hp/service/game/types'
import { gameLogin } from '@/hp/service/game'
import { enterGameStatus, EnterGameStatus } from '@/hp/utils/gameUtils'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { useLocale } from '@/hp/component/Locale'
import { toast } from 'react-hot-toast'
import { openWindowAsync } from '.'
import { queries } from '@testing-library/react'

const enterGame = async (game: IGameInfo) => {
  const req = async () => {
    try {
      const { channelGameCode, channelId, gameTypeId, id, parentGameId } = game
      const params = {
        channelId: channelId!,
        channelGameCode: channelGameCode!,
        gameType: gameTypeId!,
        gameId: id!,
      }
      // pg 电子线上id 5962
      const pgID = process.env.NEXT_PUBLIC_ENV === 'production' ? 5962 : 5182
      if (parentGameId === pgID) {
        // PG游戏需要特殊处理
        return {
          params,
          type: 'iframe',
        }
      }

      const {
        data: { loginUrl, html, errCode },
      } = await gameLogin(params)
      if (errCode !== 1) {
        // showTransferError.value = true
      }

      if (loginUrl || html) {
        // 有些三方游戏需要加载html字符串
        return loginUrl ? loginUrl : { html, writeHtml: true, type: 'html' }
      }
      return Promise.reject()
    } catch (e) {
      return Promise.reject(e)
    } finally {
    }
  }

  openWindowAsync(req)
}

export const useGame = (openModal: (game: IGameInfo) => void) => {
  const router = useRouter()
  const auth = useAuthenticate()
  const t = useLocale()
  const handleEnterGame = (game: IGameInfo) => {
    const EnterGameStatusFn = {
      [EnterGameStatus.MAINTAIN]: () => toast(t('home.game.maintenanceToast')),
      [EnterGameStatus.COMING_SOON]: () =>
        toast(t('home.game.comingSoonToast')),
      [EnterGameStatus.SPORTS]: () => enterGame(game),
      [EnterGameStatus.SUCCESS]: () =>
        game.hasChild ? openModal(game) : enterGame(game),
      [EnterGameStatus.FAIL]: () => {},
    }
    if (!auth.user) {
      router.push('/login')
    } else {
      const action = EnterGameStatusFn[enterGameStatus(game)]
      action()
    }
  }
  return {
    handleEnterGame,
  }
}
