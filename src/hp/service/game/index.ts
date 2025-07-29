import {
  gameAPI,
  IChildGameInfosRequest,
  IChildGameInfosResponse,
  IGameInfosResponse,
  IGameLoginRequest,
  IGameLoginResponse,
  IGetGameBalanceRequest,
  IGetGameBalanceResponse,
  ISyncGameBalanceRequest,
  ISyncGameBalanceResponse,
} from './types'

import hpAxios from '@/hp/utils/hpAxios'

// 获取游戏平台列表
export async function getGameInfos() {
  const res = await hpAxios.get<IGameInfosResponse[]>(gameAPI.getGameInfos, {
    params: { status: 0 },
  })
  return res.data
}
//
// 获取游戏平台子游戏列表
export async function getChildGameInfos(data: IChildGameInfosRequest) {
  const res = await hpAxios.post<IChildGameInfosResponse>(
    gameAPI.getChildGameInfos,
    data
  )
  return res.data
}

// export function getChildGameInfos(data: IChildGameInfosRequest) {
//   return service.post<IChildGameInfosResponse>({
//     url: gameAPI.getChildGameInfos,
//     data,
//   })
// }
// //
// 三方游戏登录 获取游戏链接
export async function gameLogin(data: IGameLoginRequest) {
  return await hpAxios.post<IGameLoginResponse>(gameAPI.gameLogin, data)
}
//
// // 三方游戏登录 余额查询
export function getGameBalance(data: IGetGameBalanceRequest) {
  return hpAxios.post<IGetGameBalanceResponse>(gameAPI.getGameBalance, data)
}

// // 三方游戏登录 提取可用金额到当前游戏账户
export function syncGameBalance(data: ISyncGameBalanceRequest) {
  return hpAxios.post<ISyncGameBalanceResponse>(gameAPI.syncGameBalance, data)
}
//
// // 提取三方可用金额到中心钱包
export function syncCenterBalance() {
  return hpAxios.post<Boolean>(gameAPI.syncCenterBalance, {})
}
