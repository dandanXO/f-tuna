import {
  PromotionAPI,
  IBanner,
  IShareJackpotRule,
  IRebateActivityConfig,
  IDepositActivityConfig,
  IDepositActivityForUser,
  ISubmitCommonActivityReq,
  IBetBonusActivityRes,
  ISlotBetBonusActivityRes,
  IBetBonusActivityConfig,
  ISlotBetBonusActivityConfig,
  IDailyCheckInByUserRes,
  IDailyCheckInRuleRes,
  IDailyCheckInConfigRes,
  IReferralRallyRules,
  IReferralRally,
  IReferralRallyDetail,
  IReferralRallyConfig,
  IEuropeanPreheatInfoRes,
  IGetEuroPreheatRewardsReq,
  IGetEuropeanCupPreheatBasicInfoResponse,
  IGuessingActivityConfig,
  IActivityBetDetail,
  IGuessItem,
  IGetPenaltyRuleResponse,
  IGetPenaltyConfigResponse,
  IGetPenaltyByUserResponse,
  IGetMidAutumnRuleResponse,
  IGetMidAutumnConfigResponse,
  IGetUserMidAutumnDetailResponse,
  IGetMidAutumnRankRequest,
  IGetSportsBettingRuleResponse,
  IApplySportsBettingReq,
  IGetSlotBetBonusRuleResponse,
  IGetBalanceInterestRuleResponse,
  IGetBalanceInterestConfigResponse,
  IGetLuckyOrderRewardsRequest,
  IGetApplyLuckyOrderRequest,
  IGetBetCompensationResponse,
  IGetActivityRuleResponse,
  IGetRebateGainConfigResponse,
  IGetRebateGainRecordsRequest,
  IGetApplyRebateGainRequest,
  IGetEuroLeagueProfitResponse,
  IGetSpringRankingConfigResponse,
  IGetSpringRankingRecordsRequest,
  IApplySpringRankingRequest,
  UserSpringRankingResponse,
} from './types'
import hpAxios from '@/hp/utils/hpAxios'
import { GETVipAPI } from '@/hp/service/vip/type'

// 首页banner列表
export async function getBanner() {
  const { data } = await hpAxios.get<IBanner[]>(PromotionAPI.GetBanner)
  return data
}

// 获取充值活动配置
export function getDepositActivityConfig() {
  return hpAxios.get<IDepositActivityConfig>(
    PromotionAPI.GetDepositActivityConfig
  )
}

// 获取用户充值活动信息
export function getDepositActivityForUser() {
  return hpAxios.get<IDepositActivityForUser>(
    PromotionAPI.GetDepositActivityForUser
  )
}

// 申请充值活动
export function submitDepositActivity(data: ISubmitCommonActivityReq) {
  return hpAxios.post(PromotionAPI.SubmitDepositActivity, data)
}

// 获取瓜分大奖配置
export function getShareJackpotRules() {
  return hpAxios.get<IShareJackpotRule[]>(PromotionAPI.GetShareJackpotRules)
}

// 获取返水活动配置
export function getRebateActivityConfig() {
  return hpAxios.get<IRebateActivityConfig[]>(
    PromotionAPI.GetRebateActivityConfig
  )
}

// 获取用户每周投注送奖金活动信息
export function getBetBonusActivity() {
  return hpAxios.get<IBetBonusActivityRes>(PromotionAPI.GetBetBonusActivity)
}
// 获取每周投注送奖金活动配置
export function getBetBonusActivityConfig() {
  return hpAxios.get<IBetBonusActivityConfig[]>(
    PromotionAPI.GetBetBonusActivityConfig
  )
}

// 申请每周投注送奖金活动奖金
export function submitBetBonusActivity(data: ISubmitCommonActivityReq) {
  return hpAxios.post(PromotionAPI.SubmitBetBonusActivity, data)
}

// 获取用户电子救济金活动信息
export function getSlotBetBonusActivity() {
  return hpAxios.get<ISlotBetBonusActivityRes>(
    PromotionAPI.GetSlotBetBonusActivity
  )
}
// 获取电子救济金活动配置
export function getSlotBetBonusActivityConfig() {
  return hpAxios.get<ISlotBetBonusActivityConfig>(
    PromotionAPI.GetSlotBetBonusActivityConfig
  )
}

// 申请电子救济金活动奖金
export function submitSlotBetBonusActivity(data: ISubmitCommonActivityReq) {
  return hpAxios.post(PromotionAPI.SubmitSlotBetBonusActivity, data)
}
// 获取充值活动文案配置
export function getDepositActivityCopywriting(data: { coins: string }) {
  return hpAxios.get(PromotionAPI.GetDepositActivityCopywriting, {
    params: data,
  })
}

// 获取每日签到活动配置
export function getDailyCheckInConfig() {
  return hpAxios.get<IDailyCheckInConfigRes>(PromotionAPI.GetDailyCheckInConfig)
}

// 获取用户每日签到详情
export function getDailyCheckInByUser() {
  return hpAxios.get<IDailyCheckInByUserRes>(PromotionAPI.GetDailyCheckInByUser)
}

// 用户参与每日签到
export function applyDailyCheckIn() {
  return hpAxios.post(PromotionAPI.ApplyDailyCheckIn)
}

// 获取每日签到活动规则
export function getDailyCheckInRule(params: { coins: string }) {
  return hpAxios.get<IDailyCheckInRuleRes[]>(PromotionAPI.GetDailyCheckInRule, {
    params,
  })
}

// 获取用户好友邀请信息-获取邀请链接
export function getReferralRally() {
  return hpAxios.get<IReferralRally[]>(PromotionAPI.GetReferralRally)
}

// 获取好友邀请活动规则
export function getReferralRallyRule(params: { coins: string }) {
  return hpAxios.get<IReferralRallyRules[]>(PromotionAPI.GetReferralRallyRule, {
    params,
  })
}

// 获取好友邀请活动配置
export function getReferralRallyConfig() {
  return hpAxios.get<IReferralRallyConfig>(PromotionAPI.GetReferralRallyConfig)
}

// 领取好友邀请奖励
export function getReceiveReferralRallyReward(params: { rewardId: number }) {
  return hpAxios.post(
    `${PromotionAPI.ReceiveReferralRallyReward}?rewardId=${params.rewardId}`
  )
}

// 查询用户邀请详情
export function getReferralRallyDetail() {
  return hpAxios.get<IReferralRallyDetail[]>(
    PromotionAPI.GetReferralRallyDetail
  )
}

// 活动列表
export function getPromotionList() {
  return hpAxios.post(PromotionAPI.GetPromotionList)
}

// 欧洲杯预热活动-活动信息
export function getEuropeanPreheatInfo() {
  return hpAxios.get<IEuropeanPreheatInfoRes>(
    PromotionAPI.GetEuropeanPreheatInfo
  )
}

// 参与欧洲杯预热活动
export function applyEuropeanPreheat() {
  return hpAxios.post(PromotionAPI.ApplyEuropeanPreheat)
}

// 领取欧洲杯预热活动奖励
export function getEuroPreheatRewards(data: IGetEuroPreheatRewardsReq) {
  return hpAxios.post(PromotionAPI.GetEuroPreheatRewards, data)
}

// 获取欧洲杯预热活动基本信息
export function getEuropeanCupPreheatBasicInfo() {
  return hpAxios.get<IGetEuropeanCupPreheatBasicInfoResponse>(
    PromotionAPI.GetEuropeanCupPreheatBasicInfo
  )
}

//  竞猜 - 查询竞猜活动配置
export function getGuessingActivityConfig() {
  return hpAxios.get<IGuessingActivityConfig>(
    PromotionAPI.GetGuessingActivityConfig
  )
}

// 竞猜 - 获取指定活动规则
export function SelectActivityRule(params: { activityType: number }) {
  return hpAxios.get<IDailyCheckInRuleRes>(PromotionAPI.SelectActivityRule, {
    params,
  })
}

//  竞猜 - 查询竞猜活动详情
export function getGuessActivityBetDetail() {
  return hpAxios.get<IActivityBetDetail>(PromotionAPI.GetGuessActivityBetDetail)
}

// 竞猜 - 参与竞猜-投票指定队伍
export function voteGuess(params: { guessType: number; teamId: number }) {
  return hpAxios.post<any>(
    `${PromotionAPI.VoteGuess}?guessType=${params.guessType}&teamId=${params.teamId}`
  )
}

//  竞猜 - 查询竞猜活动配置
export function getGuessActivityAll() {
  return hpAxios.get<IGuessItem[]>(PromotionAPI.GetGuessActivityAll)
}

// 获取vip等级 等信息
export async function getVipInfo() {
  const res = await hpAxios.get(GETVipAPI.vipUser)
  return res.data
}

//欧洲杯点球活动规则
export function getPenaltyRule(params: { activityType: number }) {
  return hpAxios.get<IGetPenaltyRuleResponse>(PromotionAPI.GetPenaltyRule, {
    params,
  })
}

// 获取欧洲杯点球活动配置
export function getPenaltyConfig() {
  return hpAxios.get<IGetPenaltyConfigResponse>(PromotionAPI.GetPenaltyConfig)
}

// 获取用户欧洲杯点球活动详情
export function getPenaltyByUser() {
  return hpAxios.get<IGetPenaltyByUserResponse>(
    PromotionAPI.GetUserPenaltyDetail
  )
}

// 用户参与欧洲杯点球活动
export function applyPenalty(params: { penaltyType: number }) {
  return hpAxios.post<any>(
    `${PromotionAPI.ApplyUserPenalty}?penaltyType=${params.penaltyType}`
  )
}

// 用户领取欧洲杯点球活动奖励
export function applyPenaltyReward() {
  return hpAxios.post(PromotionAPI.ApplyPenaltyReward)
}

//中秋活动规则
export function getMidAutumnRule(params: { activityType: number }) {
  return hpAxios.get<IGetMidAutumnRuleResponse>(PromotionAPI.GetMidAutumnRule, {
    params,
  })
}

// 中秋活动配置
export function getMidAutumnConfig() {
  return hpAxios.get<IGetMidAutumnConfigResponse>(
    PromotionAPI.GetMidAutumnConfig
  )
}

// 中秋活动详情
export function getMidAutumnByUser(params: { statisticDate: number }) {
  return hpAxios.get<IGetUserMidAutumnDetailResponse>(
    PromotionAPI.GetUserMidAutumnDetail,
    { params }
  )
}

//中秋活动排行榜
export function getMidAutumnRank(data: IGetMidAutumnRankRequest) {
  return hpAxios.post<any>(PromotionAPI.GetMidAutumnRank, data)
}

// 参与体育投注活动
export function applySportsBetting(data: IApplySportsBettingReq) {
  return hpAxios.post(PromotionAPI.ApplySportsBetting, data)
}

//体育投注活动规则
export function getSportsBettingRule(params: { activityType: number }) {
  return hpAxios.get<IGetSportsBettingRuleResponse>(
    PromotionAPI.GetSportsBettingRule,
    {
      params,
    }
  )
}

// 体育投注活动配置
export function getSportsBettingConfig() {
  return hpAxios.post(PromotionAPI.GetSportsBettingConfig)
}

//电子救济金活动规则
export function getSlotBetBonusRule(params: { activityType: number }) {
  return hpAxios.get<IGetSlotBetBonusRuleResponse>(
    PromotionAPI.GetActivityRule,
    {
      params,
    }
  )
}

//参与余额宝活动
export async function applyBalanceInterest() {
  const res = await hpAxios.get(PromotionAPI.ApplyBalanceInterest)
  return res.data
}

//余额宝活动规则
export function getBalanceInterestRule(params: { activityType: number }) {
  return hpAxios.get<IGetBalanceInterestRuleResponse>(
    PromotionAPI.GetBalanceInterestRule,
    {
      params,
    }
  )
}

//余额宝活动配置
export function getBalanceInterestConfig() {
  return hpAxios.get<IGetBalanceInterestConfigResponse>(
    PromotionAPI.GetBalanceInterestConfig
  )
}

// 电子幸运单活动配置
export function getLuckyOrderConfig() {
  return hpAxios.post(PromotionAPI.GetLuckyOrderConfig)
}

//电子幸运单奖励列表
export function getLuckyOrderRewards(data: IGetLuckyOrderRewardsRequest) {
  return hpAxios.post<any>(PromotionAPI.GetLuckyOrderRewards, data)
}

// 领取-电子幸运单
export function applyLuckyOrder(data: IGetApplyLuckyOrderRequest) {
  return hpAxios.post(PromotionAPI.ApplyLuckyOrder, data)
}
//参与首单包赔活动
export async function applyBetCompensation() {
  const res = await hpAxios.get(PromotionAPI.ApplyBetCompensation)
  return res.data
}

//后端配置活动规则
export function getActivityRule(params: { activityType: number }) {
  return hpAxios.get<IGetActivityRuleResponse>(
    PromotionAPI.SelectActivityRule,
    {
      params,
    }
  )
}

//首单包赔活动配置
export function getBetCompensationConfig() {
  return hpAxios.get<IGetBetCompensationResponse>(
    PromotionAPI.GetBetCompensationConfig
  )
}

//返水加赠活动配置
export function getRebateGainConfig() {
  return hpAxios.get<IGetRebateGainConfigResponse>(
    PromotionAPI.GetRebateGainConfig
  )
}

//返水加赠奖励列表
export function getRebateGainRecords(data: IGetRebateGainRecordsRequest) {
  return hpAxios.post<any>(PromotionAPI.GetRebateGainRecords, data)
}

//领取-返水加赠奖励
export function applyRebateGain(data: IGetApplyRebateGainRequest) {
  return hpAxios.post(PromotionAPI.ApplyRebateGain, data)
}

//欧冠每日负盈利活动配置
export function getEuroLeagueProfitConfig() {
  return hpAxios.get<IGetEuroLeagueProfitResponse>(
    PromotionAPI.GetEuroLeagueProfitConfig
  )
}

// 领取欧冠每日负盈利
export function applyEuroLeagueProfit(data: { id: number }) {
  return hpAxios.post(PromotionAPI.ApplyEuroLeagueProfit, data)
}

//春节排行活动配置
export function getSpringRankingConfig() {
  return hpAxios.get<IGetSpringRankingConfigResponse>(
    PromotionAPI.GetSpringRankingConfig
  )
}

//用户春节排行活动记录
export function getUserSpringRankingRecords() {
  return hpAxios.get<UserSpringRankingResponse[]>(
    PromotionAPI.GetUserSpringRankingRecords
  )
}

//领取春节排行活动奖励
export function applySpringRankingReward(data: IApplySpringRankingRequest) {
  return hpAxios.post(PromotionAPI.ApplySpringRankingReward, data)
}

//春节排行活动排行榜
export function getSpringRankingRecords(data: IGetSpringRankingRecordsRequest) {
  return hpAxios.post<any>(PromotionAPI.GetSpringRankingRecords, data)
}
