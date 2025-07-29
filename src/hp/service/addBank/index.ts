import hpAxios from '@/hp/utils/hpAxios'
import {
  BankInfos,
  PaymentInfosItem,
  paymentAPI,
  IaddCryptoAddressRequest,
  IaddCryptoAddressResponse,
  IdeleteCryptoAddressRequest,
  IdeleteCryptoAddressResponse,
  IgetBindedUsdtListRequest,
  IgetBindedUsdtListResponse,
  IgetUSDTProtocolsRequest,
  IgetUSDTProtocolsResponse,
} from './types'

// 获取银行卡列表
export function getPaymentInfos({}) {
  return hpAxios.post<PaymentInfosItem[]>(paymentAPI.getPaymentInfos, {})
}

// 获取平台银行卡列表
export function getPlatformBankInfos({}) {
  return hpAxios.post<BankInfos>(paymentAPI.getBankInfos, {})
}

// 添加银行卡
export function addBankCard(data: any) {
  return hpAxios.post<boolean>(paymentAPI.addBankCard, data)
}

// 删除银行卡
export function deleteBankCard(data: { cardId: any; code: any }) {
  return hpAxios.post<boolean>(paymentAPI.deleteBankCard, data)
}

// 用户绑定USDT地址
export function addCryptoAddress(data: IaddCryptoAddressRequest) {
  return hpAxios.post<IaddCryptoAddressResponse>(
    paymentAPI.addCryptoAddress,
    data
  )
}
// 删除已绑定USDT地址
export function deleteCryptoAddress(data: IdeleteCryptoAddressRequest) {
  return hpAxios.post<IdeleteCryptoAddressResponse>(
    paymentAPI.deleteCryptoAddress,
    data
  )
}
// USDT支持协议列表
export function getUSDTProtocols(data: IgetUSDTProtocolsRequest) {
  return hpAxios.post<IgetUSDTProtocolsResponse>(
    paymentAPI.getUSDTProtocols,
    data
  )
}
// 用户已绑定USDT列表
export function getBindedUsdtList(data: IgetBindedUsdtListRequest) {
  return hpAxios.post<IgetBindedUsdtListResponse[]>(
    paymentAPI.getBindedUsdtList,
    data
  )
}
