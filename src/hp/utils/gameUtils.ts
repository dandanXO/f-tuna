import { IGameInfo } from '@/hp/service/game/types'
import { DeviceType } from '@/hp/type'
import dayjs from 'dayjs'

export enum EnterGameStatus {
  SUCCESS = 'SUCCESS',
  FAIL = 'FAIL',
  MAINTAIN = 'MAINTAIN',
  COMING_SOON = 'COMING_SOON',
  SPORTS = 'SPORTS',
}

// 维护信息获取
export function getMaintainTime(item: IGameInfo) {
  if (!item.gameMtainInfo) return
  const {
    gameMtainInfo: { deviceType, disableService, startTime, endTime, status },
  } = item
  if (deviceType.includes(DeviceType.PC) && disableService === 1 && status) {
    return {
      dateStr:
        'từ ' +
        dayjs(startTime).format('DD/MM/YYYY HH:mm') +
        ' đến ' +
        dayjs(endTime).format('DD/MM/YYYY HH:mm'),
    }
  }
}

export const enterGameStatus = (game: IGameInfo): EnterGameStatus => {
  const activeIndexInfo = game.indexInfos?.find(
    (v) => v.indexInfo !== 0 && v.deviceType === DeviceType.PC
  )
  if (game.gameMtainInfo) {
    const {
      gameMtainInfo: { deviceType, disableService, startTime, endTime, status },
    } = game
    const isMaintain =
      deviceType.includes(DeviceType.PC) && disableService === 1 && status
    if (isMaintain) {
      return EnterGameStatus.MAINTAIN
    }
  }
  if (activeIndexInfo?.indexInfo == 1 && !game.gameMtainInfo)
    return EnterGameStatus.COMING_SOON
  if (game.id === 1) return EnterGameStatus.SPORTS
  return EnterGameStatus.SUCCESS
}
