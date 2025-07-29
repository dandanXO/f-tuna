import { AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { getCookies, langMapper } from './initAxiosHeaders'
import handleHTTPCode from '@/app/_initApp/initAxios/handleHTTPCode'
import { debounce } from 'lodash-es'
import dayjs from 'dayjs'
import { timeout } from '@/hp/config'
import Cookies from 'js-cookie'
import { LANGUAGES } from '@/utils/common'
import { getApiHost } from '@fenix/sdk/dist/utils/domain'

export enum RESPONSE_CODE {
  TOKEN_INVALID = 3040,
  LOGIN_OUT = 3060,
  TOKEN_VERIFICATION_FAILED = 11,
  PLATFORM_MAINTENANCE = 3068,
}

export enum HIDE_TOAST_CODE {
  WITHDRAW_FORBIDDEN_FOR_USERLEVEL = 2078,
}

const debouncedToastError = debounce((err) => {
  import('react-hot-toast').then((module) => {
    if (err.code === 3042) {
      const m = dayjs(err.data > 0 ? err.data : 0).minute() + 1
      module.toast.error(
        `Mã xác minh SMS quá nhiều lần không chính xác và đã hạn chế sử dụng ${m} phút.`
      )
      return
    }
    // 如果code包含HIDE_TOAST_CODE中的code，则不显示toast
    if (Object.values(HIDE_TOAST_CODE).includes(err.code)) return
    module.toast.error(err?.message)
  })
}, 200)

// todo: 待优化，确认哪些抽取到公共部分，哪些放到业务部分
const initAxios = async (axiosInstance: AxiosInstance) => {
  // axiosInstance.defaults.baseURL = baseurl
  axiosInstance.defaults.timeout = timeout

  // 请求拦截
  axiosInstance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      axiosInstance.defaults.baseURL = getApiHost()
      const cookies = await getCookies()
      let lang
      let deviceId

      if (cookies.type === 'next') {
        lang = cookies.method.get('lang')?.value || 'VN'
        deviceId = cookies.method.get('deviceId')?.value || 'UNKNOW'
      }
      if (cookies.type === 'js-cookie') {
        lang = cookies.method.get('lang') || 'VN'
        deviceId = cookies.method.get('deviceId') || 'UNKNOW'
      }

      // 临时添加请求头
      const commonHeader: { [k: string]: any } = {
        'os-type': 0,
        'device-model': 'iOS15',
        // 'User-Agent': 'apifox-',
        version: '1.0.0',
        lang: langMapper[lang as LANGUAGES] || 'VN',
      }
      commonHeader['device-id'] = deviceId

      // @ts-ignore
      config.headers = { ...config.headers, ...commonHeader }
      return config
    },
    (err) => {
      console.log(err)
    }
  )

  // 响应拦截
  axiosInstance.interceptors.response.use((res: any) => {
    if (res.code !== 0 && res.message) {
      // 客户端统一处理错误
      if (typeof Window !== 'undefined') {
        res.code !== RESPONSE_CODE.PLATFORM_MAINTENANCE &&
          debouncedToastError(res)
        if (
          [
            RESPONSE_CODE.TOKEN_INVALID,
            RESPONSE_CODE.LOGIN_OUT,
            RESPONSE_CODE.TOKEN_VERIFICATION_FAILED,
          ].includes(res.code)
        ) {
          setTimeout(() => {
            localStorage.clear()
            location.href = '/login'
            Cookies.set('isLogin', 'false')
          }, 2000)
        }
        if (
          res.code === RESPONSE_CODE.PLATFORM_MAINTENANCE &&
          location.pathname !== '/maintenance'
        ) {
          location.href = '/maintenance'
        }
        return Promise.reject(res)
      } else {
        // 服务端抛出错误
        throw new Error(res.message)
      }
    }

    return res
  }, handleHTTPCode)
}

export const initServerAxios = async (axiosInstance: AxiosInstance) => {
  const isNode =
    typeof process !== 'undefined' && process.versions && process.versions.node
  if (!isNode) return
  initAxios(axiosInstance)
}
export const initWebClientAxios = async (axiosInstance: AxiosInstance) => {
  if (typeof window === 'undefined') return
  axiosInstance.defaults.baseURL = getApiHost()

  initAxios(axiosInstance)
}
