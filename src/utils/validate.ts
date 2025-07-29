/**
 * validateAccount 6-16个字母及数字组合
 * @param [account]  账号
 * @returns 校验结果
 */

export const validateAccount = (account: string): boolean => {
  return /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,16}$/.test(String(account))
}

/**
 * validatePassword 8-20个字母及数字、字符组合
 * @param [password]  密码
 * @returns 校验结果
 */

export const validatePassword = (password: string): boolean => {
  // return /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{8,20}$/.test(String(password))
  const patternWithSymbols =
    /^(?![0-9]+$)(?![a-zA-Z]+$)(?![0-9A-Za-z]+$)[0-9A-Za-z\W]{8,20}$/
  const patternWithoutSymbols = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{8,20}$/
  return (
    patternWithoutSymbols.test(String(password)) ||
    patternWithSymbols.test(String(password))
  )
}

/**
 * validatePhone
 * 当前版本手机区号不可选，只展示越南区号，手机号码格式只检验9-10位纯数字
 * 校验手机号码9-10位纯数字  10位数字的第一位必须是0  9位第一位不能是0
 * @param [phone]
 * @returns 校验结果
 */

export const validateViPhone = (phone: string): boolean => {
  // 第一种情况：10位数字，第一位必须是0
  const pattern1 = /^0\d{9}$/

  // 第二种情况：9位数字，第一位不能是0
  const pattern2 = /^[1-9]\d{8}$/

  return pattern1.test(phone) || pattern2.test(phone)
}
/**
 * @param 手机验证码
 * @returns 结果
 */

export const validatePhoneCode = (phone: number | string): boolean => {
  return /\d{4}/.test(String(phone))
}

/*判断当前设备*/
export const deviceType = () => {
  let client = null
  if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent)) {
    //iPhone|iPad|iPod|iOS
    client = 3
  } else if (/(Android)/i.test(navigator.userAgent)) {
    //Android
    client = 2
  } else {
    //pc
    client = 0
  }
  return client
}
// 判断是否是pc
export const isPC = () => {
  /*true则pc，false则mobile*/
  let u = navigator.userAgent
  let Agents = [
    'Android',
    'iPhone',
    'webOS',
    'BlackBerry',
    'SymbianOS',
    'Windows Phone',
    'iPad',
    'iPod',
  ]
  let flag = true
  for (let i = 0; i < Agents.length; i++) {
    if (u.indexOf(Agents[i]) > 0) {
      flag = false
      break
    }
  }
  return flag
}
