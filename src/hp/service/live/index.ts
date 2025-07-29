import {
  LiveAPIEndpoint,
  LiveMatchResponse,
  // EventRecommendResponse,
} from './type'
import hpAxios from '@/hp/utils/hpAxios'

export async function getLiveMatch() {
  return hpAxios.post<LiveMatchResponse>(LiveAPIEndpoint.getLive, {})
}

// 获取赛事推荐
// export async function getEventRecommend() {
//   const res = await hpAxios.post<EventRecommendResponse[]>(
//     LiveAPIEndpoint.getEvent,
//     {}
//   )
//   return res.data
// }
