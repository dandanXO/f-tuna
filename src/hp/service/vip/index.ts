import { GETVipAPI, VIPActivit } from '@/hp/service/vip/type'
import hpAxios from '@/hp/utils/hpAxios'

// 获取vip等级 等信息
export async function getVipInfo() {
  const res = await hpAxios.get(GETVipAPI.vipUser)
  return res.data
}

// 获取vip列表等配置信息
export async function getVipConfig() {
  const res = await hpAxios.get(GETVipAPI.vipConfig, {
    params: {
      coin: 'VND',
    },
  })
  return res.data
}

// 领取晋级礼金
export function drawDownUpgradeGiftCash(data: VIPActivit) {
  return hpAxios.post(GETVipAPI.upgradeGiftUrl, data)
}

// 领取生日礼金
export function drawDownBirthdayGiftCash(data: VIPActivit) {
  return hpAxios.post(GETVipAPI.birthdayUrl, data)
}

// 领取每月红包
export function drawDownMonthGiftCash(data: VIPActivit) {
  return hpAxios.post(GETVipAPI.monthGiftUrl, data)
}
