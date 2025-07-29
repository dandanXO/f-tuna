export enum FundingAPI {
  FundingListUrl = '/fund/userAccount/balances',
}

// 资金明细订单列表
export interface IFundingOrders {
  /**
   * 发起金额
   */
  amount: number
  /**
   * 币种
   */
  coin: string
  /**
   * 创建时间
   */
  createTime: number
  /**
   * 转出钱包
   */
  fromWalletName?: string
  /**
   * 订单号
   */
  orderId: string
  /**
   * 到帐金额
   */
  realAmount: number
  /**
   * 状态，0：处理中  1：成功 2：失败
   */
  status: number
  /**
   * 子类型ID
   */
  subType?: number
  /**
   * 子类型
   */
  subTypeName: string
  /**
   * 转入钱包名称
   */
  toWalletName: string
  /**
   * 类型，参考资金明细类型接口
   */
  type: number
  updateTime: number
  /**
   * 用户ID
   */
  userId: number
  /**
   * 加/减币
   */
  changeType: number

  [property: string]: any
}

export interface IFundingOrdersRequest {
  coin?: string
  current: number
  size: number
  startTime: number
  endTime: number
  types?: number[]

  [property: string]: any
}
