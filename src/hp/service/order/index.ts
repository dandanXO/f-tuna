import hpAxios from '@/hp/utils/hpAxios'
import {
  IOrder,
  IOrderOrder,
  IOrderOrdersRequest,
  IOrderRequest,
  OrderAPI,
} from './types'
import { IPaginationProps, PaginationResult } from '../types'

/**
 * 获取注单列表数据
 * @param data
 * @returns
 */
export function getOrderList(data: IPaginationProps & IOrderOrdersRequest) {
  return hpAxios.post<IOrderOrder[]>(OrderAPI.OrderList, data)
}

/**
 * 获取注单详情数据
 * @param data
 * @returns
 */
export function getOrderDetail(data: IPaginationProps & IOrderRequest) {
  return hpAxios.post<PaginationResult<IOrder[]>>(OrderAPI.OrderDetail, data)
}
