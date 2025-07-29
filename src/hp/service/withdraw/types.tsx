export enum WithdrawAPI {
  GetWithdrawInfo = '/fund/withdraw/info',
  GetLastWithdrawOrder = '/fund/withdraw/status',
  WithdrawSubmit = '/fund/withdraw/withdraw',
}

export interface IWithdrawInfo {
  /**
   * 余额
   */
  balance: number
  /**
   * 银行卡提现是否开启
   */
  bankWithdrawOpen: boolean
  /**
   * 玩家已绑定的银行卡
   */
  cardList: Card[]
  /**
   * 币种
   */
  coin: string
  /**
   * 提现配置
   */
  config?: WithdrawIConfig
  /**
   * 剩余流水
   */
  leftAmount?: number
  /**
   * 手机号
   */
  mobile: string
  /**
   * 真实姓名
   */
  name: string
  /**
   * 是否需要短信验证，这版本没有
   */
  needSms: boolean
  /**
   * 支持数字货币协议
   */
  protocols: string[]
  /**
   * 推荐金额
   */
  recommendAmount: number[]
  /**
   * 所需流水
   */
  requireAmount: number
  /**
   * 已绑定USDT地址
   */
  usdtList: Usdt[]
  /**
   * 玩家今日提现额度
   */
  withdrawSumAmount?: number
  /**
   * 玩家今日提现次数
   */
  withdrawTimes?: number
  /**
   * 提现限额最小值
   */
  minAmount: number
  /**
   * 提现限额最大值
   */
  maxAmount: number

  [property: string]: any
}

export interface Card {
  address: string
  /**
   * 银行ID
   */
  bankId: number
  bankName: string
  /**
   * 已绑卡主键
   */
  cardId: number
  /**
   * 卡号
   */
  cardNo: string
  createTime: number
  name: string
  /**
   * 是否选中，上次提现使用这张卡则为 ture
   */
  selected: number
  status: number
  updateTime: number
  /**
   * 用户ID
   */
  userId: number
  bankLogo: string

  [property: string]: any
}

export interface WithdrawIConfig {
  /**
   * 币种
   */
  coin: string
  /**
   * 每日提现额度
   */
  dayLimitAmount?: number
  /**
   * 每日提现次数
   */
  dayLimitCount?: number
  operatorName: string

  [property: string]: any
}

export interface Usdt {
  address: string
  createTime: number
  id: number
  nickName: string
  protocol: string
  selected: number
  status: number
  updateTime: number
  userId: number
  userName: string
  name: string
  bankLogo: string
  bankId: number
  bankName: string
  cardId: number
  cardNo: string

  [property: string]: any
}

export interface ILastWithdrawOrderRes {
  /**
   * 金额
   */
  amount: number
  bankId: number
  bankName: string
  cardNo: string
  /**
   * 客户端类型
   */
  clientType: number
  /**
   * 创建时间
   */
  createTime: number
  /**
   * 是否存在待处理提现订单
   */
  existWithdraw: boolean
  /**
   * 商户ID
   */
  merchantId: number
  name: string
  orderId: string
  /**
   * 风险类型，0：正常
   */
  riskType: string
  /**
   * 分单操作人
   */
  seperateCreator: string
  /**
   * 分单时间
   */
  seperateDate: number
  /**
   * 分单理由
   */
  seperateReason: string
  /**
   * 状态
   */
  status: number
  updateTime: number
  userId: number
  /**
   * 用户层级
   */
  userLevel: string
  username: string
  /**
   * 用户类型，0：用户  1：代理
   */
  userType: number
  /**
   * VIP层级
   */
  vipLevel: number
  /**
   * 出款方式， 0: 人工打款       1: 自动出款      2: 三方手动出款
   */
  withdrawType: number
  digitalAmount: any

  [property: string]: any
}

export interface IWithdrawSubmitReq {
  amount: number
  cardId: number
  coin: string
  code?: string

  [property: string]: any
}
