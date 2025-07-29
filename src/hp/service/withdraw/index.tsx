import hpAxios from '@/hp/utils/hpAxios'
import {
  WithdrawAPI,
  IWithdrawInfo,
  IWithdrawSubmitReq,
  ILastWithdrawOrderRes,
} from '@/hp/service/withdraw/types'

// 提现 获取提现信息
export function getWithdrawInfo() {
  return hpAxios.post<IWithdrawInfo>(WithdrawAPI.GetWithdrawInfo, {})
}

// 提现 用户最后一条提现记录
export function getLastWithdrawOrder() {
  return hpAxios.post<ILastWithdrawOrderRes>(
    WithdrawAPI.GetLastWithdrawOrder,
    {}
  )
}

// 提现 submit
export function withdrawSubmit(data: IWithdrawSubmitReq) {
  return hpAxios.post(WithdrawAPI.WithdrawSubmit, data)
}
