import { IGameInfo } from '@/hp/service/game/types'
import dayjs from 'dayjs'
import { IGameLogo } from '@/hp/service/game/types'
import { LANGUAGES } from '@/utils/common'
import Cookies from 'js-cookie'
import { once } from 'lodash-es'
import { getCookies } from './_initApp/initAxios/initAxiosHeaders'
import { getDeviceId } from '@/hp/service/common'
import { getAwsHost, endpoints as DOMAINS } from '@fenix/sdk/dist/utils/domain'
import axios from 'axios'
import { getDomains } from '@/hp/service/user'

// 维护信息获取
export function getMaintainInfo(item: IGameInfo) {
  if (!item.gameMtainInfo) return

  const {
    gameMtainInfo: { deviceType, disableService, startTime, endTime, status },
  } = item

  if (deviceType.includes(0) && disableService === 1 && status) {
    return {
      dateStr:
        dayjs(startTime).format('MM.DD HH:mm') +
        '~' +
        dayjs(endTime).format('MM.DD HH:mm'),
    }
  }
}

export const getGameImgUrl = (
  logoList: IGameLogo[],
  type = 3,
  deviceType = 0
) => {
  const cookieLang = Cookies.get('lang') || LANGUAGES.VN

  // 语言 1:英文 2:越语 3:中文
  const mapper = {
    [LANGUAGES.ENG]: 1,
    [LANGUAGES.VN]: 2,
    [LANGUAGES.CMN]: 3,
  }
  const lang = mapper[cookieLang as keyof typeof mapper] || mapper[LANGUAGES.VN]

  // TODO 需更換deviceType

  if (logoList && logoList.length) {
    const url =
      logoList.find(
        (v) =>
          v.deviceType === deviceType && v.type === type && v.language === lang
      )?.logoUrl || ''
    if (url) {
      return process.env.NEXT_PUBLIC_AWS_BASE_URL + url
    }
  }
  return '/'
}

const getDeviceFingerPrint = async () => {
  const cookies = await getCookies()
  const result = await (window as any).nef.getToken()
  if (result.code === 200 || result.code === 201) {
    const res = await getDeviceId({ token: result.token })
    cookies.method.set('deviceId', `PC-${res.data.deviceId}`)
  }
}

export async function initFingerPrint() {
  const cookies = await getCookies()
  const deviceId = cookies.method.get('deviceId')
  // 定义一个函数，用于初始化指纹
  function loadFingerPrint() {
    if (deviceId && `${deviceId}` !== 'PC-undefined') {
      return
    }
    // 创建一个新的 script 元素
    const script = document.createElement('script')
    // 设置 script 元素的 src 属性，指向 nefingerprint.js 文件
    script.src = '/nefingerprint.js'
    // 当脚本加载完成后，执行以下代码
    script.onload = () => {
      // 创建一个新的 NEFingerprint 实例，并将其赋值给 window.nef
      // @ts-ignore
      window.nef = createNEFingerprint({
        // appId: 'YD00059970718546',
        // businessID: '21fc2adcdd7930bdfc6086d5e6fa36e7',
        // 三方要求改为appID
        appId: '21fc2adcdd7930bdfc6086d5e6fa36e7',
        timeout: 6000,
      })
      // 如果 appStore.deviceId 不存在
      if (!deviceId) {
        // 获取设备指纹
        getDeviceFingerPrint()
      }
    }

    // 将 script 元素添加到 body 元素的末尾
    document.body.appendChild(script)
  }

  // 创建一个 PerformanceObserver 实例，用于观察性能条目
  const observer = new PerformanceObserver(
    // 使用 Lodash 的 once 函数确保回调函数只执行一次
    once((list) => {
      list.getEntries().forEach(
        once(() => {
          // requestIdleCallback(ios 800ms后执行，其他浏览器500ms后执行)
          setTimeout(loadFingerPrint, !!window.requestIdleCallback ? 500 : 800)
        })
      )
    })
  )
  // 开始观察paint 类型的性能条目(largest-contentful-paint不兼容ios)
  observer.observe({ type: 'paint', buffered: true })
}

/**
 * Domains filter
 * @param url
 * @param [defaultSubdomains]
 * @returns
 */
export function domainFilter(
  url: string,
  defaultSubdomains = '',
  isFilterSubdomains: boolean = false
) {
  if (!url) {
    return ''
  }
  const newMainDomain = new URL(getAwsHost()).hostname.replace('s.', '')
  try {
    // 尝试创建一个 URL 对象
    const urlObj = new URL(url)
    // 提取子域名部分
    const subdomains = isFilterSubdomains
      ? ''
      : urlObj.hostname.split('.').slice(0, -2).join('.')
    // 构建新的主机名，保留子域名
    const newHostname = subdomains
      ? `${subdomains}.${newMainDomain}`
      : newMainDomain
    // 设置新的主机名
    urlObj.hostname = newHostname
    // 返回修改后的 URL 字符串
    return urlObj.href
  } catch (e) {
    // 如果 URL 无效（没有主机部分），则使用默认的协议 https:
    const defaultProtocol = 'https:'
    // 确保路径以斜杠开头
    const path = url.startsWith('/') ? url : '/' + url
    const preSubdomains = defaultSubdomains ? `${defaultSubdomains}.` : ''
    // 如果 URL 没有主机部分，则直接使用默认的主机名
    // 构建完整的 URL
    return `${defaultProtocol}//${preSubdomains}${newMainDomain}${path}`
  }
}

/**
 * Checks domains for availability.
 * @param domains
 * @returns
 */
export async function checkDomains() {
  const defaultProdDomains =
    process.env.NEXT_PUBLIC_ENV === 'production'
      ? DOMAINS.map((item: string) => `https://client-api.${item}`)
      : []
  const domainRes = await getDomains()
  const domains = domainRes.data
    .filter((item) => item.type === 6 && item.url)
    .map((item) => item.url as string)
  // defaultProdDomains和 domains合并去重
  const allDomains = Array.from(new Set([...defaultProdDomains, ...domains]))
  const requests = allDomains.map((domain) => {
    return axios
      .head(domain + '/user/check/status')
      .then((response) => {
        // 如果状态码不是200，返回域名和状态码
        if (response.status !== 200) {
          return { domain, status: response.status }
        }
        return null // 请求成功且状态码为200，返回null
      })
      .catch((error) => {
        // 请求失败，返回域名和错误状态码或网络错误
        return {
          domain,
          status: error.response ? error.response.status : 'Network Error',
        }
      })
  })

  // 使用Promise.all同时发起所有请求
  const results = await Promise.all(requests)

  // 过滤掉成功的请求（即那些返回null的请求），只保留有错误的请求
  return results.filter((result) => result !== null)
}
