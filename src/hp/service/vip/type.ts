export enum GETVipAPI {
  vipUser = '/activity/get/vipInfo',
  vipConfig = '/activity/config/get/vipConfig',
  upgradeGiftUrl = '/activity/apply/upgradeGift',
  birthdayUrl = '/activity/apply/birthdayActivity',
  monthGiftUrl = '/activity/apply/monthGift',
}

export interface IVipUserInfoRequest {
  //当前经验值
  currentExpReq: number

  //需要升级经验值
  needExpReq: number

  //当前VIP等级
  currentVipLevel: number

  //下一个VIP等级
  nextVipLevel: number

  //当前已过天数
  currentDay: number

  //保级天数
  maintainExp: number

  //升降机需要天数
  needDay: number

  //生日礼金
  birthdayBonus?: number

  //活动ID
  activityId?: number

  // 生日礼金对象
  birthdayActivity?: IActivity

  // 月礼金对象
  monthGiftActivity?: IActivity

  // 晋级礼金对象
  upgradeGiftActivity?: IActivity

  // 佳节礼金
  holidayGifts?: number

  // 专属活动
  exclusiveActivity?: number

  // 极速出款
  fastWithdrawals?: number

  //状态
  status?: number
  // status 状态 0: 未达标，2：立即参加，4：领取中，6：已领取，12：失效
}

export enum Status {
  Await = 0, // 未达标
  JoinAtOnce = 2, // 立即参加
  Claiming = 4, //领取中
  Claimed = 6, // 已领取
  BecameInvalid = 12, // 失效
}

export interface IActivity {
  bonus?: any // 奖金
  activityId?: any // 活动id
  status?: Status // 状态 0: 未达标，2：立即参加，4：领取中，6：已领取，12：失效，
}

export interface VIPActivit {
  activityId: number | any
}

export interface IVipInfo {
  level?: number | string
  levelName?: number | string
  upgradeExp?: any
  maintainExp?: any
  birthdayCashGift?: any
  monthCashGift?: any
  holidayGifts?: any
  upgradeCashGift?: any
  fastWithdrawals?: any
  exclusiveActivity?: any
}
