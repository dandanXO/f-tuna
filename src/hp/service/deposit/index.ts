import hpAxios from '@/hp/utils/hpAxios'
import {
  IDepositInfosRes,
  IDepositSubmitInsideReq,
  IDepositSubmitInsideRes,
  IDepositSubmitOutsideReq,
  IDepositSubmitOutsideRes,
  ILastDepositCancelReq,
  ILastDepositOrderRes,
  DepositAPI,
} from './types'

// 充值- 用户最后一条充值记录
export function getLastDepositOrder() {
  return hpAxios.post<ILastDepositOrderRes>(DepositAPI.GetLastDepositOrder, {})
}

// 充值-商户信息展示
export function getDepositInfos() {
  return hpAxios.post<IDepositInfosRes>(DepositAPI.GetDepositInfos, {})
}

// 充值提交 - 内部页面
export function depositSubmitInside(data: IDepositSubmitInsideReq) {
  return hpAxios.post<IDepositSubmitInsideRes>(
    DepositAPI.DepositSubmitInside,
    data
  )
}

// 充值提交 - 跳转三方
export function depositSubmitOutside(data: IDepositSubmitOutsideReq) {
  return hpAxios.post<IDepositSubmitOutsideRes>(
    DepositAPI.DepositSubmitOutside,
    data
  )
}

// 充值-用户手动撤销
export function depositCancel(data: ILastDepositCancelReq) {
  return hpAxios.post(DepositAPI.DepositCancel, data)
}
