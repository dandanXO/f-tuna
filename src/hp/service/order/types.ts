export enum OrderAPI {
  OrderList = '/order/order/getOrderAgg',
  OrderDetail = '/order/order/searchOrders',
}

// 注单首页类型
export interface IOrderOrder {
  /**
   * 金额
   */
  betAmount: number
  /**
   * 0VND 1USDT
   */
  currency?: number
  /**
   * 游戏id
   */
  gameId?: number
  /**
   * 单数
   */
  orders: number
  /**
   * 盈利
   */
  profit: number
  /**
   * 游戏信息
   */
  gameInfo: IOrderGameInfo
  [property: string]: any
}

// 详情 - 注单类型
export interface IOrder {
  /**
   * 投注金额
   */
  betAmount?: number
  /**
   * 渠道id
   */
  channelId?: number
  /**
   * 币种
   */
  currency?: number
  detailList?: IOrderDetail[]
  deviceId?: string
  deviceType?: number
  /**
   * 展示投注额
   */
  displayBetAmount?: number
  /**
   * 提前结算状态
   */
  earlyStatus?: number
  /**
   * 游戏类型：1体育，2电竞，3彩票，4真人，5捕鱼，6电子，7棋牌，8金融
   */
  gameType?: number
  id: number
  loginIp?: string
  /**
   * 二次结算
   */
  secondSettlement?: number
  /**
   * 结算金额
   */
  settlementAmount?: number
  /**
   * 结算id
   */
  settlementId?: string
  /**
   * 盈利
   */
  settlementProfit?: number
  /**
   * 结算状态
   */
  settlementStatus?: number
  /**
   * 结算时间
   */
  settlementTime?: number
  /**
   * 注单状态 0未结算 1取消 2已结算
   */
  ticketStatus?: number
  /**
   * 注单id
   */
  transactionId: string
  /**
   * 下单时间
   */
  transactionTime?: number
  /**
   * 用户id
   */
  userId?: number
  /**
   * 有效投注金额
   */
  validBetAmount?: number
}

// 注单里的详情列表
export interface IOrderDetail {
  /**
   * 0 未结算  1和 2输 3赢 4赢半 5输半 6取消 7提前结算
   */
  betResult?: number
  /**
   * 联赛名
   */
  leagueName?: string
  /**
   * 赔率类型
   */
  marketType?: string
  /**
   * 比赛名
   */
  matchName?: string
  /**
   * 比赛时间
   */
  matchTime?: number
  /**
   * 比赛类型
   */
  matchType?: string
  /**
   * 赔率
   */
  oddsValue?: string
  playName?: string
  playOptionName?: string
  /**
   * 轮数
   */
  roundNo?: string
  settleScore?: string
  /**
   * 游戏名
   */
  sportName?: string
  /**
   * 队伍A
   */
  teamA?: string
  /**
   * 队伍B
   */
  teamB?: string
  [property: string]: any
}

export interface IOrderOrdersRequest {
  searchTimeType?: number
  startTime: number
  endTime?: number
  /**
   * 0:未结算 1:取消 2:已结算
   */
  ticketStatus?: 0 | 1 | 2
}

export interface IOrderRequest {
  userId?: number
  searchTimeType?: number
  gameId: number
  ticketStatus?: number | null
  startTime: number
  endTime?: number
}

export interface IOrderGameInfo {
  channelGameCode: string
  channelId: number
  code: string
  gameTypeId: number
  id: number
  name: string
  sort: number
  logoList: IOrderGameLogo[]
}

export interface IOrderGameLogo {
  /** logo
   * 设备类型 PC:0 H5:1 ANDROID:2 IOS:3 PAD:4;
   */
  deviceType: number
  gameId: number
  id: number
  /**
   * 语言 1:英文 2:越语 3:中文
   */
  language: number
  logoUrl: string
  /**
   * 1大 2小 3缩
   */
  type: number
}
