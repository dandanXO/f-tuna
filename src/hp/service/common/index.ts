import hpAxios from '@/hp/utils/hpAxios'
import {
  CommonApi,
  ICommonApiRequest,
  ICommonApiResponse,
  IDomainCheckRequest,
  IDomainCheckResponse,
  IPlatformMaintainResponse,
  IReportDataConfigRequest,
  IReportDataConfigResponse,
} from './types'

export function getDeviceId(data: ICommonApiRequest) {
  return hpAxios.post<ICommonApiResponse>(CommonApi.GetDeviceId, data)
}

export function getPlatformMaintain() {
  return hpAxios.get<IPlatformMaintainResponse>(CommonApi.GetPlatformMaintain)
}

export function getDomainCheck(data: IDomainCheckRequest) {
  return hpAxios.post<IDomainCheckResponse>(CommonApi.DomainCheck, data)
}

export function getReportDataConfig(params?: IReportDataConfigRequest) {
  return hpAxios.get<IReportDataConfigResponse[]>(
    CommonApi.GetReportDataConfig,
    {
      params,
    }
  )
}
