import hpAxios from '@/hp/utils/hpAxios'
import {
  FundingAPI,
  IFundingOrders,
  IFundingOrdersRequest,
} from '@/hp/service/funding/types'
import { PaginationResult } from '@/hp/service/types'

// 获取资金明细列表
export function getFundingList(data: IFundingOrdersRequest) {
  return hpAxios.post<PaginationResult<IFundingOrders[]>>(
    FundingAPI.FundingListUrl,
    data
  )
}
