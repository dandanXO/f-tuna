import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery,
} from '@tanstack/react-query'
import { AxiosResponse } from 'axios'
import {
  applyDailyCheckIn,
  applyEuropeanPreheat,
  getBetBonusActivity,
  getBetBonusActivityConfig,
  getDailyCheckInByUser,
  getDailyCheckInConfig,
  getDailyCheckInRule,
  getDepositActivityConfig,
  getDepositActivityCopywriting,
  getDepositActivityForUser,
  getEuropeanPreheatInfo,
  getEuroPreheatRewards,
  getRebateActivityConfig,
  getShareJackpotRules,
  getSlotBetBonusActivity,
  getSlotBetBonusActivityConfig,
  submitBetBonusActivity,
  submitDepositActivity,
  submitSlotBetBonusActivity,
  getReferralRallyRule,
  getReferralRally,
  getReferralRallyConfig,
  getReferralRallyDetail,
  getPromotionList,
  getEuropeanCupPreheatBasicInfo,
  getGuessingActivityConfig,
  SelectActivityRule,
  getGuessActivityBetDetail,
  getGuessActivityAll,
  getVipInfo,
  getPenaltyRule,
  applyPenaltyReward,
  getPenaltyByUser,
  getPenaltyConfig,
  getMidAutumnRule,
  getMidAutumnConfig,
  getMidAutumnByUser,
  getMidAutumnRank,
  applySportsBetting,
  getSportsBettingRule,
  getSportsBettingConfig,
  getSlotBetBonusRule,
  getBalanceInterestRule,
  getBalanceInterestConfig,
  applyLuckyOrder,
  getLuckyOrderRewards,
  getLuckyOrderConfig,
  getActivityRule,
  getBetCompensationConfig,
  applyRebateGain,
  getRebateGainRecords,
  getRebateGainConfig,
  getEuroLeagueProfitConfig,
  getSpringRankingRecords,
  getSpringRankingConfig,
  getUserSpringRankingRecords,
  applySpringRankingReward,
} from '@/hp/service/promotion'
import {
  IApplySportsBettingReq,
  IApplySpringRankingRequest,
  IBetBonusActivityConfig,
  IBetBonusActivityRes,
  IDepositActivityConfig,
  IDepositActivityForUser,
  IGetApplyLuckyOrderRequest,
  IGetApplyRebateGainRequest,
  IGetEuroPreheatRewardsReq,
  IGetLuckyOrderRewardsRequest,
  IGetMidAutumnRankRequest,
  IGetRebateGainRecordsRequest,
  IGetSpringRankingRecordsRequest,
  IRebateActivityConfig,
  ISubmitCommonActivityReq,
} from '@/hp/service/promotion/types'

// 获取充值活动配置
export const useGetDepositActivityConfig = (
  options?: UseQueryOptions<AxiosResponse<IDepositActivityConfig>, Error>
) => {
  return useQuery({
    ...options,
    queryKey: ['promotion', 'getDepositActivityConfig'],
    queryFn: () => {
      return getDepositActivityConfig()
    },
  })
}
// 获取用户充值活动信息
export const useGetDepositActivityForUser = (
  options?: UseQueryOptions<AxiosResponse<IDepositActivityForUser, null>, Error>
) => {
  return useQuery({
    ...options,
    queryKey: ['promotion', 'getDepositActivityForUser'],
    queryFn: () => {
      return getDepositActivityForUser()
    },
  })
}

// 获取返水活动配置
export const useGetRebateActivityConfig = (
  options?: UseQueryOptions<AxiosResponse<IRebateActivityConfig>, Error>
) => {
  return useQuery({
    ...options,
    queryKey: ['promotion', 'getRebateActivityConfig'],
    queryFn: () => {
      return getRebateActivityConfig()
    },
  })
}

// 申请充值活动
export const useSubmitDepositActivityMutation = (
  options?: UseMutationOptions<
    AxiosResponse<any, ISubmitCommonActivityReq>,
    Error,
    ISubmitCommonActivityReq
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'submitDepositActivity'],
    mutationFn: (data) => {
      return submitDepositActivity(data)
    },
  })
}

// 获取瓜分大奖配置
export const useGetShareJackpotRules = (
  options?: UseQueryOptions<AxiosResponse<IRebateActivityConfig>, Error>
) => {
  return useQuery({
    ...options,
    queryKey: ['promotion', 'getShareJackpotRules'],
    queryFn: () => {
      return getShareJackpotRules()
    },
  })
}

// 获取用户每周投注送奖金活动信息
export const useGetBetBonusActivity = (
  options?: UseQueryOptions<AxiosResponse<IBetBonusActivityRes>, Error>
) => {
  return useQuery({
    ...options,
    queryKey: ['promotion', 'getBetBonusActivity'],
    queryFn: () => {
      return getBetBonusActivity()
    },
  })
}

// 获取每周投注送奖金活动配置
export const useGetBetBonusActivityConfig = (
  options?: UseQueryOptions<AxiosResponse<IBetBonusActivityConfig[]>, Error>
) => {
  return useQuery({
    ...options,
    queryKey: ['promotion', 'getBetBonusActivityConfig'],
    queryFn: () => {
      return getBetBonusActivityConfig()
    },
  })
}

// 获取用户电子救济金活动信息
export const useGetSlotBetBonusActivity = (isLogin: boolean) => {
  return useQuery({
    queryKey: ['promotion', 'getSlotBetBonusActivity'],
    queryFn: () => {
      return getSlotBetBonusActivity()
    },
    refetchOnMount: 'always',
    enabled: isLogin,
  })
}

// 获取电子救济金活动配置
export const useGetSlotBetBonusActivityConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getSlotBetBonusActivityConfig'],
    queryFn: () => {
      return getSlotBetBonusActivityConfig()
    },
    refetchOnMount: 'always',
  })
}

// 申请每周投注送奖金活动奖金
export const useSubmitBetBonusActivityMutation = (
  options?: UseMutationOptions<
    AxiosResponse<null, ISubmitCommonActivityReq>,
    Error,
    ISubmitCommonActivityReq
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'submitBetBonusActivity'],
    mutationFn: (data) => {
      return submitBetBonusActivity(data)
    },
  })
}

// 申请电子救济金活动奖金
export const useSubmitSlotBetBonusActivityMutation = (
  options?: UseMutationOptions<
    AxiosResponse<null, ISubmitCommonActivityReq>,
    Error,
    ISubmitCommonActivityReq
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'submitSlotBetBonusActivity'],
    mutationFn: (data) => {
      return submitSlotBetBonusActivity(data)
    },
  })
}

// 获取充值活动文案配置
export const useGetDepositActivityCopywritingConfig = (data?: any) => {
  return useQuery({
    queryKey: ['promotion', 'getDepositActivityCopywriting'],
    queryFn: () => {
      return getDepositActivityCopywriting(data)
    },
  })
}

// 获取用户每日签到详情
export const useGetDailyCheckInByUser = () => {
  return useQuery({
    queryKey: ['promotion', 'getDailyCheckInByUser'],
    queryFn: () => {
      return getDailyCheckInByUser()
    },
    refetchOnMount: 'always',
  })
}

// 获取每日签到活动配置
export const useGetDailyCheckInConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getDailyCheckInConfig'],
    queryFn: () => {
      return getDailyCheckInConfig()
    },
    refetchOnMount: 'always',
  })
}

// 获取每日签到活动规则
export const useGetDailyCheckInRule = (params: { coins: string }) => {
  return useQuery({
    queryKey: ['promotion', 'getDailyCheckInRule'],
    queryFn: () => {
      return getDailyCheckInRule(params)
    },
    refetchOnMount: 'always',
  })
}

// 用户参与每日签到
export const useApplyDailyCheckIn = (
  options?: UseMutationOptions<AxiosResponse, Error, any>
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'applyDailyCheckIn'],
    mutationFn: () => {
      return applyDailyCheckIn()
    },
  })
}

// 获取好友邀请活动配置
export const useGetReferralRallyConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getReferralRallyConfig'],
    queryFn: () => {
      return getReferralRallyConfig()
    },
    staleTime: 0,
  })
}

// 获取好友邀请活动-邀请链接
export const useGetReferralRally = (isLogin: boolean) => {
  if (isLogin) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useQuery({
      queryKey: ['promotion', 'getReferralRally'],
      queryFn: () => {
        return getReferralRally()
      },
      staleTime: 0,
    })
  } else {
    return {
      data: { data: null },
      refetch: () => {},
    }
  }
}

// 获取好友邀请活动规则
export const useGetReferralRallyRule = () => {
  return useQuery({
    queryKey: ['promotion', 'getReferralRallyRule'],
    queryFn: () => {
      return getReferralRallyRule({ coins: 'VND' })
    },
    staleTime: 0,
  })
}

// 查询用户邀请详情-包含邀请人数详情
export const useGetReferralRallyDetail = (isLogin: boolean) => {
  if (isLogin) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useQuery({
      queryKey: ['promotion', 'getReferralRallyDetail'],
      queryFn: () => {
        return getReferralRallyDetail()
      },
      staleTime: 0,
    })
  } else {
    return {
      data: null,
      refetch: () => {},
    }
  }
}

// 活动列表
export const useGetPromotionList = () => {
  return useQuery({
    queryKey: ['promotion', 'getPromotionList'],
    queryFn: () => {
      return getPromotionList()
    },
    staleTime: 0,
  })
}

// 获取欧洲杯预热活动基础信息
export const useGetEuropeanCupPreheatBasicInfo = () => {
  return useQuery({
    queryKey: ['promotion', 'getEuropeanCupPreheatBasicInfo'],
    queryFn: () => {
      return getEuropeanCupPreheatBasicInfo()
    },
    refetchOnMount: 'always',
  })
}

// 欧洲杯预热活动-活动信息
export const useGetEuropeanPreheatInfo = () => {
  return useQuery({
    queryKey: ['promotion', 'getEuropeanPreheatInfo'],
    queryFn: () => {
      return getEuropeanPreheatInfo()
    },
    refetchOnMount: 'always',
    // enabled: isLogin,
  })
}

// 参与欧洲杯预热活动
export const useApplyEuropeanPreheat = (
  options?: UseMutationOptions<AxiosResponse, Error, any>
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'applyEuropeanPreheat'],
    mutationFn: () => {
      return applyEuropeanPreheat()
    },
  })
}

// 参与欧洲杯预热活动
export const useGetEuroPreheatRewards = (
  options?: UseMutationOptions<
    AxiosResponse<boolean, ISubmitCommonActivityReq>,
    Error,
    IGetEuroPreheatRewardsReq
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'getEuroPreheatRewards'],
    mutationFn: (data) => {
      return getEuroPreheatRewards(data)
    },
  })
}

// 竞猜 - 查询竞猜活动配置
export const useGetGuessingActivityConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getGuessingActivityConfig'],
    queryFn: () => {
      return getGuessingActivityConfig()
    },
    refetchOnMount: 'always',
  })
}

// 竞猜 - 获取指定活动规则
export const useGetSelectActivityRule = () => {
  return useQuery({
    queryKey: ['promotion', 'SelectActivityRule'],
    queryFn: () => {
      return SelectActivityRule({ activityType: 12 })
    },
    refetchOnMount: 'always',
  })
}

// 竞猜 - 查询竞猜活动详情
export const useGetGuessActivityBetDetail = (isLogin: boolean) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return useQuery({
    queryKey: ['promotion', 'getGuessActivityBetDetail'],
    queryFn: () => {
      return getGuessActivityBetDetail()
    },
    refetchOnMount: 'always',
    enabled: isLogin,
  })
}

// 竞猜 - 查询 当前强类别下所有球队的投票信息
export const useGetGuessActivityAll = () => {
  return useQuery({
    queryKey: ['promotion', 'getGuessActivityAll'],
    queryFn: () => {
      return getGuessActivityAll()
    },
    refetchOnMount: 'always',
  })
}

// 竞猜 - 查询 当前用户vip等级
export const useGetUserInfo = (isLogin: boolean) => {
  if (isLogin) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useQuery({
      queryKey: ['promotion', 'getVipInfo'],
      queryFn: () => {
        return getVipInfo()
      },
      refetchOnMount: 'always',
    })
  }
  return { data: null, refetch: () => {} }
}

//欧洲杯点球规则
export const useGetPenaltyRule = () => {
  return useQuery({
    queryKey: ['promotion', 'getPenaltyRule'],
    queryFn: () => {
      return getPenaltyRule({ activityType: 14 })
    },
    refetchOnMount: 'always',
  })
}

// 获取欧洲杯点球活动配置
export const useGetPenaltyConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getPenaltyConfig'],
    queryFn: () => {
      return getPenaltyConfig()
    },
    refetchOnMount: 'always',
  })
}

// 获取用户欧洲杯点球详情
export const useGetPenaltyByUser = (isLogin: boolean) => {
  return useQuery({
    queryKey: ['promotion', 'getPenaltyByUser'],
    queryFn: () => {
      return getPenaltyByUser()
    },
    refetchOnMount: 'always',
    enabled: isLogin,
  })
}
// 用户领取欧洲杯点球奖励
export const useApplyPenaltyReward = (
  options?: UseMutationOptions<AxiosResponse, Error, any>
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'applyPenaltyReward'],
    mutationFn: () => {
      return applyPenaltyReward()
    },
  })
}

//中秋活动规则
export const useGetMidAutumnRule = () => {
  return useQuery({
    queryKey: ['promotion', 'getMidAutumnRule'],
    queryFn: () => {
      return getMidAutumnRule({ activityType: 15 })
    },
    refetchOnMount: 'always',
  })
}

// 中秋活动配置
export const useGetMidAutumnConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getMidAutumnConfig'],
    queryFn: () => {
      return getMidAutumnConfig()
    },
    refetchOnMount: 'always',
  })
}

// 获取用户中秋活动详情
export const useGetMidAutumnByUser = (isLogin: boolean, date: number) => {
  return useQuery({
    queryKey: ['promotion', 'getMidAutumnByUser'],
    queryFn: () => {
      return getMidAutumnByUser({ statisticDate: date })
    },
    refetchOnMount: 'always',
    enabled: isLogin,
  })
}

export const useGetMidAutumnRank = (
  options?: UseMutationOptions<
    AxiosResponse<null, IGetMidAutumnRankRequest>,
    Error,
    IGetMidAutumnRankRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'getMidAutumnRank'],
    mutationFn: (data) => {
      return getMidAutumnRank(data)
    },
  })
}

// 参与体育投注活动
export const useApplySportsBetting = (
  options?: UseMutationOptions<
    AxiosResponse<any, IApplySportsBettingReq>,
    Error,
    IApplySportsBettingReq
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'applySportsBetting'],
    mutationFn: (data: IApplySportsBettingReq) => {
      return applySportsBetting(data)
    },
  })
}

//体育投注活动规则
export const useGetSportsBettingRule = () => {
  return useQuery({
    queryKey: ['promotion', 'getSportsBettingRule'],
    queryFn: () => {
      return getSportsBettingRule({ activityType: 16 })
    },
    refetchOnMount: 'always',
  })
}

// 体育投注活动配置
export const useGetSportsBettingConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getSportsBettingConfig'],
    queryFn: () => {
      return getSportsBettingConfig()
    },
    staleTime: 0,
    refetchOnMount: 'always',
  })
}

//电子救济金活动规则
export const useGetSlotBetBonusRule = () => {
  return useQuery({
    queryKey: ['promotion', 'getSlotBetBonusRule'],
    queryFn: () => {
      return getSlotBetBonusRule({ activityType: 2 })
    },
    refetchOnMount: 'always',
  })
}

//余额宝活动规则
export const useGetBalanceInterestRule = () => {
  return useQuery({
    queryKey: ['promotion', 'getBalanceInterestRule'],
    queryFn: () => {
      return getBalanceInterestRule({ activityType: 17 })
    },
    refetchOnMount: 'always',
  })
}

//余额宝活动配置
export const useGetBalanceInterestConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getBalanceInterestConfig'],
    queryFn: () => {
      return getBalanceInterestConfig()
    },
    staleTime: 0,
  })
}

//活动规则
export const useGetBetBonusRule = () => {
  return useQuery({
    queryKey: ['promotion', 'getBetBonusRule'],
    queryFn: () => {
      return getSlotBetBonusRule({ activityType: 1 })
    },
    refetchOnMount: 'always',
  })
}

//活动规则
export const useGetRebateRule = () => {
  return useQuery({
    queryKey: ['promotion', 'getRebateRule'],
    queryFn: () => {
      return getSlotBetBonusRule({ activityType: 1 })
    },
    refetchOnMount: 'always',
  })
}
//电子幸运单奖励
export const useGetLuckyOrderRewards = (
  options?: UseMutationOptions<
    AxiosResponse<null, IGetLuckyOrderRewardsRequest>,
    Error,
    IGetLuckyOrderRewardsRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'getLuckyOrderRewards'],
    mutationFn: (data) => {
      return getLuckyOrderRewards(data)
    },
  })
}

// 领取-电子幸运单活动
export const useApplyLuckyOrder = (
  options?: UseMutationOptions<
    AxiosResponse<any, IGetApplyLuckyOrderRequest>,
    Error,
    IGetApplyLuckyOrderRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'applyLuckyOrder'],
    mutationFn: (data: IApplySportsBettingReq) => {
      return applyLuckyOrder(data)
    },
  })
}

// 电子幸运单活动配置
export const useGetLuckyOrderConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getLuckyOrderConfig'],
    queryFn: () => {
      return getLuckyOrderConfig()
    },
    staleTime: 0,
    refetchOnMount: 'always',
  })
}

//获取活动规则
//activityType : 1~18
export const useGetActivityRule = (params: { activityType: number }) => {
  return useQuery({
    queryKey: ['promotion', 'getActivityRule'],
    queryFn: () => {
      return getActivityRule(params)
    },
    refetchOnMount: 'always',
  })
}

//首单包赔活动配置
export const useGetBetCompensationConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getBetCompensationConfig'],
    queryFn: () => {
      return getBetCompensationConfig()
    },
    staleTime: 0,
  })
}

//返水加赠奖励记录
export const useGetRebateGainRecords = (
  options?: UseMutationOptions<
    AxiosResponse<null, IGetRebateGainRecordsRequest>,
    Error,
    IGetRebateGainRecordsRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'getRebateGainRewards'],
    mutationFn: (data: IGetRebateGainRecordsRequest) => {
      return getRebateGainRecords(data)
    },
  })
}

// 领取-返水加赠活动
export const useApplyRebateGain = (
  options?: UseMutationOptions<
    AxiosResponse<any, IGetApplyRebateGainRequest>,
    Error,
    IGetApplyRebateGainRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'applyRebateGain'],
    mutationFn: (data: IGetApplyRebateGainRequest) => {
      return applyRebateGain(data)
    },
  })
}

// 返水加赠活动配置
export const useGetRebateGainConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getRebateGainConfig'],
    queryFn: () => {
      return getRebateGainConfig()
    },
    staleTime: 0,
    refetchOnMount: 'always',
  })
}

//欧冠每日负盈利活动配置
export const useGetEuroLeagueProfitConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getEuroLeagueProfitConfig'],
    queryFn: () => {
      return getEuroLeagueProfitConfig()
    },
    staleTime: 0,
  })
}

//春节排行活动配置
export const useGetSpringRankingConfig = () => {
  return useQuery({
    queryKey: ['promotion', 'getSpringRankingConfig'],
    queryFn: () => {
      return getSpringRankingConfig()
    },
    refetchOnMount: 'always',
  })
}

// 获取用户春节排行活动记录
export const useGetSpringRankingByUser = (isLogin: boolean) => {
  return useQuery({
    queryKey: ['promotion', 'getSpringRankingByUser'],
    queryFn: () => {
      return getUserSpringRankingRecords()
    },
    refetchOnMount: 'always',
    enabled: isLogin,
  })
}

//春节排行活动排行榜
export const useGetSpringRankingRecords = (
  options?: UseMutationOptions<
    AxiosResponse<null, IGetSpringRankingRecordsRequest>,
    Error,
    IGetSpringRankingRecordsRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'getSpringRankingRecords'],
    mutationFn: (data: IGetSpringRankingRecordsRequest) => {
      return getSpringRankingRecords(data)
    },
  })
}

// 领取春节排行活动奖励
export const useApplySpringRankingReward = (
  options?: UseMutationOptions<
    AxiosResponse<any, IApplySpringRankingRequest>,
    Error,
    IApplySpringRankingRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['promotion', 'applySpringRankingReward'],
    mutationFn: (data: IApplySpringRankingRequest) => {
      return applySpringRankingReward(data)
    },
  })
}
