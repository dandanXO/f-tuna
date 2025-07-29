import {
  addBankCard,
  addCryptoAddress,
  deleteBankCard,
  deleteCryptoAddress,
  getBindedUsdtList,
  getPaymentInfos,
  getPlatformBankInfos,
  getUSDTProtocols,
} from '@/hp/service/addBank'
import {
  AddBankFormData,
  BankInfos,
  IaddCryptoAddressRequest,
  IaddCryptoAddressResponse,
  IdeleteCryptoAddressRequest,
  IdeleteCryptoAddressResponse,
  IgetBindedUsdtListRequest,
  IgetUSDTProtocolsRequest,
  PaymentInfosItem,
} from '@/hp/service/addBank/types'
import {
  UseMutationOptions,
  useMutation,
  UseQueryOptions,
  useQuery,
} from '@tanstack/react-query'
import { AxiosResponse } from 'axios'

// 获取平台支持的银行卡列表
export const useGetPlatformBankInfosConfig = (
  options?: UseQueryOptions<AxiosResponse<BankInfos>, Error>
) => {
  return useQuery({
    ...options,
    queryKey: ['addBank', 'getPlatformBankInfos'],
    queryFn: () => {
      return getPlatformBankInfos({})
    },
  })
}

// 绑定银行卡
export const useAddBankCardMutation = (
  options?: UseMutationOptions<
    AxiosResponse<boolean, AddBankFormData>,
    Error,
    AddBankFormData
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['addBank', 'addBankCard'],
    mutationFn: (data) => {
      return addBankCard(data)
    },
  })
}

// 获取平已经绑定的银行卡
export const useGetPaymentInfosConfig = (
  options?: UseQueryOptions<AxiosResponse<PaymentInfosItem[]>, Error>
) => {
  return useQuery({
    ...options,
    queryKey: ['addBank', 'getPaymentInfos'],
    queryFn: () => {
      return getPaymentInfos({})
    },
    refetchOnMount: 'always',
  })
}

// 删除银行卡
export const useDeleteBankCardMutation = (
  options?: UseMutationOptions<
    AxiosResponse<boolean, { cardId: any; code: any }>,
    Error,
    { cardId: any; code: any }
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['addBank', 'deleteBankCard'],
    mutationFn: (data) => {
      return deleteBankCard(data)
    },
  })
}

// 用户绑定USDT地址
export const useAddCryptoAddressMutation = (
  options?: UseMutationOptions<
    AxiosResponse<IaddCryptoAddressResponse>, // 假设的返回类型
    Error,
    IaddCryptoAddressRequest // 假设的请求类型
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['addCryptoAddress'],
    mutationFn: (data) => addCryptoAddress(data),
  })
}

// 删除已绑定USDT地址
export const useDeleteCryptoAddressMutation = (
  options?: UseMutationOptions<
    AxiosResponse<IdeleteCryptoAddressResponse>, // 假设的返回类型
    Error,
    IdeleteCryptoAddressRequest // 假设的请求类型
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['deleteCryptoAddress'],
    mutationFn: (data) => deleteCryptoAddress(data),
  })
}

// USDT支持协议列表
export const useUSDTProtocolsQuery = (data: IgetUSDTProtocolsRequest) => {
  return useQuery({
    queryKey: ['getUSDTProtocols', data],
    queryFn: () => getUSDTProtocols(data),
    staleTime: 0,
  })
}

// 用户已绑定USDT列表
export const useBindedUsdtListQuery = (data: IgetBindedUsdtListRequest) => {
  return useQuery({
    queryKey: ['getBindedUsdtList', data],
    queryFn: () => getBindedUsdtList(data),
    staleTime: 0,
    refetchOnMount: 'always',
  })
}
