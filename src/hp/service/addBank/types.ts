// 收款相关
export enum paymentAPI {
  getPaymentInfos = '/fund/withdraw/bank/userList',
  getBankInfos = '/fund/payment/bank/list',
  addBankCard = '/fund/withdraw/bank/bindCard',
  deleteBankCard = '/fund/withdraw/bank/delete',
  addCryptoAddress = '/fund/withdraw/usdt/bindUsdt',
  deleteCryptoAddress = '/fund/withdraw/usdt/delete',
  getUSDTProtocols = '/fund/withdraw/usdt/protocols',
  getBindedUsdtList = '/fund/withdraw/usdt/userList',
}

export interface PaymentInfosItem {
  createTime: number
  updateTime: number
  bankLogo: string
  cardId: number
  userId: number
  bankId: number
  bankName: string
  name: string
  cardNo: string
  address: string
  status: number
  selected: number
}

export interface BankInfosItem {
  bankId: number
  bankLogo: string
  bankName: string
  bankUrl: string
  coin: string
  max: number
  min: number
  sort: number
  status: number
  updateTime: number
}

export interface BankInfos {
  current: number
  pages: number
  records: BankInfosItem[]
  size: number
  total: number
  totalType: number
}

export interface AddBankFormData {
  name?: string
  cardNo?: string
  bankId?: any
  bankName?: string
  code?: string
  protocol?: string
  address?: string
  nickName?: string
}

export interface IaddCryptoAddressRequest {
  /**
   * 地址
   */
  address?: string
  /**
   * 别名
   */
  nickName?: string
  /**
   * 协议
   */
  protocol?: string
}
export type IaddCryptoAddressResponse = boolean
export interface IdeleteCryptoAddressRequest {
  /**
   * ID
   */
  id: number
  code: number | string
}
export interface IdeleteCryptoAddressResponse {
  /**
   * 收款地址，0xodo8risfsiodsidsdi
   */
  address?: string
  createTime?: number
  id?: number
  /**
   * 别名
   */
  nickName?: string
  /**
   * 协议
   */
  protocol?: string
  /**
   * 选中状态，0：否  1：是
   */
  selected?: number
  /**
   * 状态，0 正常  1已删除
   */
  status?: number
  updateTime?: number
  userId?: number
  /**
   * 用户名
   */
  userName?: string
}
export interface IgetUSDTProtocolsRequest {
  [k: string]: any
}
export interface IgetUSDTProtocolsResponse {
  /**
   * 描述
   */
  message: string
  /**
   * 协议
   */
  protocol: string
}
export interface IgetBindedUsdtListRequest {
  [k: string]: any
}
export interface IgetBindedUsdtListResponse {
  /**
   * 收款地址，0xodo8risfsiodsidsdi
   */
  address?: string
  createTime?: number
  id?: number
  /**
   * 别名
   */
  nickName?: string
  /**
   * 协议
   */
  protocol?: string
  /**
   * 选中状态，0：否  1：是
   */
  selected?: number
  /**
   * 状态，0 正常  1已删除
   */
  status?: number
  updateTime?: number
  userId?: number
  /**
   * 用户名
   */
  userName?: string
}
