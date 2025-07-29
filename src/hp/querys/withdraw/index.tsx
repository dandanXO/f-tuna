import {
  useMutation,
  UseMutationOptions,
  useQuery,
} from '@tanstack/react-query'
import {
  getLastWithdrawOrder,
  getWithdrawInfo,
  withdrawSubmit,
} from '@/hp/service/withdraw'
import { AxiosResponse } from 'axios'
import { IWithdrawSubmitReq } from '@/hp/service/withdraw/types'

// 提现信息
export const useWithdrawData = () => {
  return useQuery({
    queryKey: ['withdraw', 'infos'],
    queryFn: () => getWithdrawInfo(),
    refetchOnMount: 'always',
  })
}

// 提现订单信息
export const useLastWithdrawOrder = () => {
  return useQuery({
    queryKey: ['withdraw', 'order'],
    queryFn: () => getLastWithdrawOrder(),
    refetchOnMount: 'always',
  })
}

// 提现提交
export const useWithdrawSubmit = (
  options?: UseMutationOptions<AxiosResponse, Error, IWithdrawSubmitReq>
) => {
  return useMutation({
    ...options,
    mutationKey: ['deposit', 'submit'],
    mutationFn: (data) => {
      return withdrawSubmit(data)
    },
  })
}
