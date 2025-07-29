// 钱包相关  充值，提现，绑卡

export enum DepositAPI {
  GetDepositInfos = '/fund/recharge/info',
  DepositSubmitInside = '/fund/recharge/transfer',
  DepositSubmitOutside = '/fund/recharge/submit',
  GetLastDepositOrder = '/fund/recharge/status',
  DepositCancel = '/fund/recharge/cancel',
}

export interface IDepositInfosRes {
  paymentInfos: IPaymentInfo[]
  isFirst: boolean

  [property: string]: any
}

export interface IPaymentInfo {
  merchantList?: IChannel[]
  /**
   * 支付ID
   */
  paymentId?: number
  /**
   * 支付logo
   */
  paymentLogo?: string
  /**
   * 支付名称
   */
  paymentName?: string
  /**
   * 快捷金额
   */
  recommendAmount?: number[]

  [property: string]: any
}

export interface IChannel {
  /**
   * 网银-支持银行列表
   */
  bankList?: string[]
  /**
   * 渠道ID
   */
  channelId?: number
  /**
   * 渠道名称
   */
  channelName?: string
  /**
   * 轮询数量
   */
  cycleCount?: number
  /**
   * 轮询优先级
   */
  cyclePriority?: number
  /**
   * 最大值
   */
  maxAmount?: number
  /**
   * 商户号
   */
  merchantCode?: string
  /**
   * 商户ID
   */
  merchantId?: number
  /**
   * 商户名称
   */
  merchantName?: string
  /**
   * 充值最小值
   */
  minAmount?: number
  /**
   * 是否需要输入姓名
   */
  needName?: boolean
  /**
   * 充值通道ID
   */
  rechargeAppId?: number
  /**
   * 充值每日限额
   */
  rechargeDailyLimit?: number
  /**
   * VIP 等级
   */
  vipLevel?: string[]
  /**
   * 收银台展示方式，true:本平台展示， false:三方平台展示
   */
  innerPay?: boolean

  [property: string]: any
}

export interface IDepositSubmitInsideReq {
  /**
   * 金额
   */
  amount: number
  /**
   * 收银台展示方式，true:本平台展示， false:三方平台展示
   */
  innerPay?: boolean
  name?: string
  /**
   * 支付方式ID
   */
  paymentId: number
  /**
   * 充值通道ID
   */
  rechargeAppId: number

  [property: string]: any
}

export interface IDepositSubmitInsideRes {
  amount: number
  /**
   * 支行
   */
  bankBranchName: string
  /**
   * 平台银行ID
   */
  bankId: number
  bankInfo: IBankInfo
  /**
   * 银行名称
   */
  bankName: string
  /**
   * 卡号
   */
  cardNo: string
  /**
   * 错误码，0：正常 1:系统异常 2：三方异常
   */
  errorCode: number
  /**
   * 姓名
   */
  name: string
  /**
   * 支付方式名称
   */
  paymentName: string
  tradeId: string

  [property: string]: any
}

export interface IDepositSubmitOutsideReq {
  /**
   * 金额
   */
  amount: number
  /**
   * 支付方式ID
   */
  paymentId: number
  /**
   * 充值通道ID
   */
  rechargeAppId: number
  name?: string

  [property: string]: any
}

export interface IDepositSubmitOutsideRes {
  // 三方跳转链接
  redirectUrl?: string
  // 三方HTML代码 用于打开新窗口加载
  html?: string
}

export interface ILastDepositOrderRes {
  /**
   * 金额
   */
  amount: number
  /**
   * 银行卡信息
   */
  bankInfo?: IBankInfo
  /**
   * 创建时间
   */
  createTime: number
  /**
   * 是否存在未处理订单，true：是  false ：否
   */
  existRecharge: boolean
  /**
   * 订单过期时间
   */
  expiredDate: number
  /**
   * 订单号
   */
  orderId: string
  /**
   * 支付方式ID
   */
  paymentId: number
  /**
   * 支付名称
   */
  paymentName: string
  /**
   * 展示方式， 0:三方收银台, 1: 平台收银台（展示bankInfo）,2:数字货币(展示数字货币信息)
   */
  showType: number
  /**
   * 状态
   */
  status: number

  [property: string]: any
}

export interface IBankInfo {
  /**
   * 收款卡开户行
   */
  bankcardBranch: string
  /**
   * 收款银行名称
   */
  bankcardName: string
  /**
   * 收款卡号
   */
  bankcardNo: string
  /**
   * 附言
   */
  keyword: string
  /**
   * 收款账户人
   */
  owner: string
  /**
   * 二维码
   */
  qrCode: string

  [property: string]: any
}

export interface ILastDepositCancelReq {
  orderId: string
}
