import {
  gameLogin,
  getGameBalance,
  getGameInfos,
  syncGameBalance,
} from '@/hp/service/game'
import {
  IGameLoginRequest,
  IGameLoginResponse,
  IGetGameBalanceRequest,
  IGetGameBalanceResponse,
  ISyncGameBalanceRequest,
  ISyncGameBalanceResponse,
  gameAPI,
} from '@/hp/service/game/types'
import {
  UseMutationOptions,
  useMutation,
  useQuery,
} from '@tanstack/react-query'
import { AxiosResponse } from 'axios'

export const useOrderList = () => {
  return useQuery({
    queryKey: [gameAPI.getGameInfos],
    queryFn: getGameInfos,
  })
}

// 登录游戏
export const useGameLoginMutation = (
  options?: UseMutationOptions<
    AxiosResponse<IGameLoginResponse>,
    Error,
    IGameLoginRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: [gameAPI.gameLogin],
    mutationFn: (data) => {
      return gameLogin(data)
    },
  })
}

export const useGetGameBalance = (
  options?: UseMutationOptions<
    AxiosResponse<IGetGameBalanceResponse>,
    Error,
    IGetGameBalanceRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: [gameAPI.getGameBalance],
    mutationFn: (data) => {
      return getGameBalance(data)
    },
  })
}

export const useSyncGameBalance = (
  options?: UseMutationOptions<
    AxiosResponse<ISyncGameBalanceResponse>,
    Error,
    ISyncGameBalanceRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: [gameAPI.syncGameBalance],
    mutationFn: (data) => {
      return syncGameBalance(data)
    },
  })
}
