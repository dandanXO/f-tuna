import { GETMessageAPI, IGGetAnnouncementRequest, IHomeNotice } from './type'
import hpAxios from '@/hp/utils/hpAxios'

// 查看消息列表
export async function getMessageList(data: IGGetAnnouncementRequest) {
  const res = await hpAxios.get(GETMessageAPI.getAnnounce, {
    params: data,
  })
  return res.data
}

// 已读
export function updateStatus(id: number) {
  return hpAxios.post(
    // 特殊处理这个请求
    `${GETMessageAPI.updateStatus}?id=${id}&messageType=0`
  )
}

// export function getAnnounceInfos(params: IGGetAnnouncementRequest) {
//   return service.get<IGGetAnnouncementResponse>({
//     url: GETMessageAPI.getAnnounce,
//     params,
//   })
// }
//
// // 是否已读
// export function hasBeenRead(params: IGGetAnnouncementByReadRequest) {
//   return service.get<IGGetAnnouncementByReadResponse>({
//     url: GETMessageAPI.getHasbeenRead,
//     params,
//   })
// }
//
// // 已读
// export function hasRead(params: IGGetAnnouncementUnreadRequest) {
//   return service.post<IGGetAnnouncementUnreadResponse>({
//     url: GETMessageAPI.getHasRead,
//     params,
//   })
// }

// 获取首页跑马灯消息
export async function getHomeNotice() {
  const res = await hpAxios.get<IHomeNotice[]>(GETMessageAPI.getHomeNotice, {})
  return res.data
}

// // 获取资金明细详情
// export function getFundsDetails(data: IGetBalanceRecordDetailRequest) {
//   return service.post<IGetBalanceRecordDetailResponse>({
//     url: GETMessageAPI.getFundsDetails,
//     data,
//   })
// }
