// 游戏相关
export enum gameAPI {
  getGameInfos = '/client/cooperate/gameInfo/getGameInfos',
  getGameMaintain = '/game-maintain/info',
  gameLogin = '/cooperate/gameCenter/login',
  getGameBalance = '/cooperate/gameCenter/getBalance',
  syncGameBalance = '/cooperate/gameCenter/syncBalance',
  syncCenterBalance = '/cooperate/gameCenter/syncCenterBalance',
  getChildGameInfos = '/client/cooperate/gameInfo/getChildGameInfos',
}

export interface IGameInfosResponse {
  code: string
  gameInfos?: IGameInfo[]
  id: number
  name: string
  sort?: number
  status?: number
  [property: string]: any
}

export interface IGameInfo {
  channelGameCode?: string /* 渠道code */
  channelId?: number /* 渠道id */
  code?: string
  gameMtainInfo?: {
    deviceType: number[] /* 设备类型，0:PC,1:H5,2:ANDROID,3:IOS */
    disableService: number /* 禁用服务，1:入口 */
    endTime: number /* 结束时间戳,毫秒 */
    startTime: number /* 开始时间戳,毫秒 */
    status: number /* 状态 1 维护中 */
    [property: string]: any
  }
  gameTypeId: number /* 游戏类型：1体育，2电竞，3彩票，4真人，5捕鱼，6电子，7棋牌，8金融 */
  id: number
  activeIndexInfo?: IIndexInfo /* 角标信息 * 1:敬请期待 * 2:新上线 * 3:推荐 * 0:无 */
  indexInfos?: IIndexInfo[]
  logoList?: IGameLogo[]
  name?: string
  sort?: number
  parentGameId?: number /* 父游戏id */
  status?: number /* 0:正常 1:下架 */
  walletType?: number /* 1:转账钱包 2:共享钱包 */
  imgUrl?: string
  hasChild: boolean /* 是否有子游戏 */
  [property: string]: any
}

export interface IIndexInfo {
  deviceType: number /* 0:PC,1:H5,2:ANDROID,3:IOS */
  gameId?: number /* 所属游戏 */
  id: number
  indexInfo: number /* 角标信息 * 1:敬请期待 * 2:新上线 * 3:推荐 * 0:无 */
  linkUrl?: string /* 跳转url */
  [property: string]: any
}
export interface IGameLogo {
  deviceType?: number /* 设备类型 PC:0 H5:1 ANDROID:2 IOS:3 PAD:4 */
  id: number
  language?: number /* 语言 1:英文 2:越语 3:中文 */
  logoUrl?: string
  type?: number /* 1大图 2大图变 3大图角标 4小图 5下拉图 6下拉图变 */
  [property: string]: any
}

export interface IGameLoginRequest {
  channelGameCode: string /* 三方游戏code */
  channelId: number /* 渠道id */
  gameId: number /* 游戏id */
  gameType: number /* 游戏类型id */
  [property: string]: any
}

export interface IGameLoginResponse {
  apiServerAddress: string
  h5Address: string
  pcAddress: string
  pushServerAddress: string
  token: string
  errCode: number // 0 转账处理中 1 转账成功  2 转账失败
  [property: string]: any
}

export interface IGetGameBalanceRequest {
  channelId: number
  gameId: number
  gameType: number
  [property: string]: any
}

export interface IGetGameBalanceResponse {
  balance?: number
  currencyId?: number
  [property: string]: any
}

export interface ISyncGameBalanceRequest {
  channelId: number /* 渠道id */
  gameId: number /* 游戏id */
  gameType: number /* 游戏类型id */
  [property: string]: any
}

export interface ISyncGameBalanceResponse {
  balance?: number
  currencyId?: number
  status?: number
  [property: string]: any
}

export interface IChildGameInfosRequest {
  current: number
  gameCategoryId?: number
  parentGameId: number
  size: number
  /**
   * 0正常 1冻结
   */
  status?: number
  [property: string]: any
}

export interface ISubGameTab {
  code?: string /* code */
  id: number
  name: string /* 名称 */
  sort?: number /* 排序 */
  [property: string]: any
}
export interface IChildGameInfosResponse {
  current?: number
  pages?: number
  records: IGameInfo[]
  gameCategories?: ISubGameTab[]
  size?: number
  total?: number
  [property: string]: any
}
