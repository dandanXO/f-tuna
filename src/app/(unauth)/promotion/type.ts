export enum PromotionNames {
  Invite = 'invite', // 邀请好友活动,
  FirstDeposit = 'firstDeposit', // 首次存款活动,
  Rebate = 'rebate', // 返水活动
  ShareTheJackpot = 'shareTheJackpot', // 瓜分大奖活动
  BetBonus = 'betBonus', // 每周投注送奖金活动
  SlotBetBonus = 'slotBetBonus', // 电子救济金活动
  EuroCupPreheat = 'euroCupPreheat', // 欧洲杯预热活动
  Penalty = 'penalty', //欧洲杯点球活动
}

export interface IPromotion {
  img: string
  name: string
  title: string
  SubTitle: string
  [property: string]: any
}
