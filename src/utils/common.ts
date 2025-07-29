import { getApiHost, getAwsHost } from '@fenix/sdk/dist/utils/domain'
import { floor } from 'lodash-es'
// 语言 英文: ENG, 繁体中文: ZHO, 简体中文: CMN, 越南: VN
export enum LANGUAGES {
  ENG = 'en-US',
  CMN = 'zh-CN',
  VN = 'vi-VN',
}

export enum DEVICETYPES {
  PC,
  H5,
  ANDROID,
  IOS,
  PAD,
}

export enum NextEnvType {
  TEST = 'test',
  UAT = 'uat',
  PRODUCTION = 'production',
}

export function getH5BaseDomain() {
  switch (process.env.NEXT_PUBLIC_ENV) {
    case NextEnvType.TEST:
      return 'https://h5.ab77.com'
    case NextEnvType.UAT:
      return 'https://h5.ab77.com'
    case NextEnvType.PRODUCTION:
      const domain = getApiHost().replace('https://client-api.', 'https://h5.')
      return domain
  }
}

//获取时间戳 今天：day = 0;昨天：day=1;7天：day=7; 30天：day=30
export function newGetTimestamp(day: number) {
  // 获取当前日期
  const today = new Date()

  // 获取昨日的日期
  const beforeday = new Date(today)
  beforeday.setDate(today.getDate() - day)

  // 获取昨日的开始时间戳（00:00:00）
  beforeday.setHours(0, 0, 0, 0)
  const lastTimeStartTimestamp = beforeday.getTime()

  // 获取今天的开始时间戳（00:00:00）
  today.setHours(0, 0, 0, 0)
  const todayStartTimestamp = today.getTime()
  if (day === 1) {
    return [lastTimeStartTimestamp, todayStartTimestamp]
  } else if (day === 0) {
    return [todayStartTimestamp, new Date().getTime()]
  } else {
    return [lastTimeStartTimestamp, new Date().getTime()]
  }
  // const time = new Date(new Date(new Date().toLocaleDateString()).getTime() - day * 24 * 3600 * 1000).getTime()
  // return time
}

// 接受一个电话号码作为参数，判断是否为9位且第一位不是0，如果是，则在前面添加0
export function formatPhoneNumber(phoneNumber: any) {
  // 判断是否为9位且第一位不是0
  const isNineDigitNonZero =
    /^\d{9}$/.test(phoneNumber) && phoneNumber[0] !== '0'

  // 如果满足条件，则在前面添加0
  if (isNineDigitNonZero) {
    phoneNumber = '0' + phoneNumber
  }

  return phoneNumber
}

// 隐藏手机号中间5位
export function mobileFilter(value: string | number) {
  let str = String(value)
  return `${str.slice(0, 3)}*****${str.slice(8)}`
}

/**
 *  金额过滤器
 * @param value   金额
 * @param options   配置项
 * @param options.symbol 是否显示符号
 * @param options.absoult 是否取绝对值
 * @returns
 */
export function amountFilter(
  value: number = 0,
  options: { symbol?: boolean; absoult?: boolean } = {
    symbol: false,
    absoult: false,
  }
): string {
  const { symbol, absoult } = options
  const isPositive = value > 0
  const prefix = symbol && isPositive ? '+' : ''

  // 正数向下取整，负数向上取整
  let amount = isPositive ? Math.floor(value) : Math.ceil(value)
  if (absoult) {
    amount = Math.abs(amount)
  }
  return prefix + amount.toLocaleString()
}

/**
 * 获取aws图片地址
 * @param path 图片path 或图片url
 * @param forceUrl 是否强制使用 path 作为 url
 * @returns string 图片地址
 */
export function domainFilter(path: string, forceUrl: boolean = false) {
  if (!path) {
    // 如果 path 为空，则返回空字符串
    return ''
  } else if (forceUrl) {
    // 如果强制使用 url，则直接返回 path
    return path
  } else if (/^http(s)?:\/\//.test(path)) {
    // 如果是 http:// 或者 https:// 开头的地址，则拼接 path 到域名
    const url = new URL(path)
    return `${process.env.NEXT_PUBLIC_AWS_BASE_URL}${url.pathname}`
  }
  return `${process.env.NEXT_PUBLIC_AWS_BASE_URL}${path}`
}

const Numbers = {
  TRILLION: 1000000000000, // 万亿
  BILLION: 1000000000, // 十亿
  MILLION: 1000000, // 百万
  THOUSAND: 1000, // 千
  DIGIT: 1,
}

/**
 * 格式化超大数字，自动根据数字带单位
 * @param value The number to format.
 * @param options The formatting options.
 * @param options.symbol Whether to include a symbol in the formatted result. Default is false.
 * @param options.precision The number of decimal places to include in the formatted result. Default is 0.
 * @returns The formatted number as a string.
 */
export function fortmatNumberWithUnits(
  value: number = 0,
  options: {
    symbol?: boolean
    precision?: number
    defaultValue?: number | string
  } = {
    symbol: false,
    precision: 0,
    defaultValue: 0,
  }
): string {
  const { symbol, precision, defaultValue = 0 } = options
  // 是否为负数
  let isNegative = value < 0
  if (isNegative) {
    value = Math.abs(value)
  }
  let result: number | string | undefined
  if (value === 0) {
    result = defaultValue
    // } else if (value > Numbers.TRILLION) {
    //   // 万亿
    //   result = formatValue(value, Numbers.TRILLION, precision) + 'T'
  } else if (value >= Numbers.BILLION) {
    // 十亿
    result = formatValue(value, Numbers.BILLION, precision) + 'Tỷ'
  } else if (value >= Numbers.MILLION) {
    // 百万
    result = formatValue(value, Numbers.MILLION, precision) + 'Tr'
    // } else if (value > Numbers.THOUSAND) {
    //   // 千
    //   result = formatValue(value, Numbers.THOUSAND, precision) + 'k'
  } else {
    result = formatValue(value, Numbers.DIGIT, precision)
  }
  return (isNegative ? `-${result}` : symbol ? `+${result}` : result) + ''
}

/**
 * 按照精度位数 + 加千分符 一起格式化返回值
 * @param value
 * @param denominator
 * @param precision
 */
function formatValue(
  value: number,
  denominator: number,
  precision?: number
): string {
  return floor(value / denominator, precision).toLocaleString()
}

/* 处理金额的tr单位 */
export function amountFormatTr(value: number = 0) {
  return fortmatNumberWithUnits(value, { precision: 3 })
}

/**
 * 展开一个对象的所有键，将嵌套的键连接成一个字符串。
 *
 * @param obj - 要展开的对象。这个对象的值可以是任何类型，但是键必须是字符串。
 * @param parentKey - 父键。这个参数是可选的，如果提供了这个参数，它会被添加到所有的键前面。
 *
 * @returns 一个新的对象，这个对象的键是原始对象的键的连接，值是原始对象的值。
 *
 * @throws 如果 `obj` 不是一个对象，这个函数会抛出一个错误。
 */
export function flattenKeys(
  obj: { [key: string]: any },
  parentKey = ''
): object {
  if (typeof obj !== 'object' || obj === null) {
    throw new Error('The first argument must be an object.')
  }

  let result: { [key: string]: any } = {}
  for (let key in obj) {
    let newKey = parentKey ? `${parentKey}.${key}` : key
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      Object.assign(result, flattenKeys(obj[key], newKey))
    } else {
      result[newKey] = obj[key]
    }
  }
  return result
}
