import { InternalAxiosRequestConfig } from 'axios'
import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies'
import Cookies from 'js-cookie'
import { LANGUAGES } from '@/utils/common'

type Cookie<T extends 'next' | 'js-cookie'> = {
  type: T
  method: T extends 'next' ? ReadonlyRequestCookies : typeof Cookies
}

export const getCookies: () => Promise<
  Cookie<'next'> | Cookie<'js-cookie'>
> = () => {
  return new Promise((resolve, reject) => {
    try {
      if (typeof Window === 'undefined') {
        import('next/headers').then((headers) => {
          const cookies = headers.cookies()
          const cookieNext: Cookie<'next'> = {
            type: 'next',
            method: cookies,
          }
          resolve(cookieNext)
        })
      } else {
        import('js-cookie').then((cookies) => {
          const cookieJsCookie: Cookie<'js-cookie'> = {
            type: 'js-cookie',
            method: cookies.default,
          }
          resolve(cookieJsCookie)
        })
      }
    } catch (e) {
      reject(e)
    }
  })
}

export const langMapper = {
  [LANGUAGES.ENG]: 'ENG',
  [LANGUAGES.CMN]: 'CMN',
  [LANGUAGES.VN]: 'VN',
}

const initAxiosHeaders = async (config: InternalAxiosRequestConfig) => {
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
}

export default initAxiosHeaders
