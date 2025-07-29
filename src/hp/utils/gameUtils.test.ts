import { enterGameStatus, EnterGameStatus } from './gameUtils'
import { IGameInfo } from '@/hp/service/game/types'
import { DeviceType } from '@/hp/type'
import { describe, it, expect } from 'vitest'

describe('enterGameStatus', () => {
  it('returns MAINTAIN when game has gameMtainInfo', () => {
    const game: IGameInfo = {
      id: 1,
      hasChild: false,
      gameTypeId: 1,
      gameMtainInfo: {
        deviceType: [0, 2, 3],
        disableService: 1,
        endTime: 1693036800000,
        startTime: 1692940400000,
        status: 1,
      },
      indexInfos: [],
    }
    const result = enterGameStatus(game)
    expect(result).toBe(EnterGameStatus.MAINTAIN)
  })

  it('returns COMING_SOON when activeIndexInfo is present and indexInfo is 1', () => {
    const game: IGameInfo = {
      id: 2,
      hasChild: true,
      gameTypeId: 1,
      indexInfos: [
        { indexInfo: 0, deviceType: DeviceType.PC, id: 1 },
        { indexInfo: 1, deviceType: DeviceType.PC, id: 2 },
      ],
    }
    const result = enterGameStatus(game)
    expect(result).toBe(EnterGameStatus.COMING_SOON)
  })

  it('returns SPORTS when game id is 1', () => {
    const game: IGameInfo = {
      id: 1,
      hasChild: false,
      indexInfos: [],
      gameTypeId: 1,
    }
    const result = enterGameStatus(game)
    expect(result).toBe(EnterGameStatus.SPORTS)
  })

  it('returns SUCCESS when none of the above conditions are met', () => {
    const game: IGameInfo = {
      id: 3,
      hasChild: false,
      gameTypeId: 1,
      indexInfos: [
        { indexInfo: 0, deviceType: DeviceType.PC, id: 2 },
        { indexInfo: 2, deviceType: DeviceType.PC, id: 3 },
      ],
    }
    const result = enterGameStatus(game)
    expect(result).toBe(EnterGameStatus.SUCCESS)
  })
})
