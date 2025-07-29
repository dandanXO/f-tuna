// import { service } from '../index'
import {
  IForgetSubmitRequest,
  IForgetValidateResponse,
  IGetSmsCodeRequest,
  ILoginRequest,
  ILoginResponse,
  IPhoneLoginRequest,
  IRegSubmitRequest,
  IRegSubmitResponse,
  IResetPassword,
  ISetWithdrawValRequest,
  IUserBalance,
  IValidateRequest,
  IValidateSmsCodeRequest,
  IValidateUpdateBirdthdayRequest,
  UserInfo,
  userAPI,
  IReportDomainRequest,
  IReportDomainResponse,
  IGetDomainsDomainResponse,
  IUpdateTelephoneRequest,
} from './types'
import hpAxios from '@/hp/utils/hpAxios'

// 注册第一步：行为验证
export function regValidate(data: IValidateRequest) {
  return hpAxios.post<string>(userAPI.RegValidate, data)
}

// 注册第二步 获取手机验证码
export function getValidateCode(data: string) {
  return hpAxios.post<string>(userAPI.GetValidateCode + '?accessToken=' + data)
}

// 注册第三步 提交
export function regSubmit(data: IRegSubmitRequest) {
  return hpAxios.post<IRegSubmitResponse>(userAPI.RegSubmit, data)
}

// 获取用户信息
export async function fetchUserInfo(): Promise<UserInfo> {
  const res = await hpAxios.get<UserInfo>(userAPI.FetchUserInfo)
  return res.data
}

// 获取用户余额
export async function getUserBalance(): Promise<IUserBalance> {
  const res = await hpAxios.post<IUserBalance>(userAPI.GetUserBalance, null)
  return res.data
}

//
// 手机登录第一步 行为验证
export function loginValidate(data: IValidateRequest) {
  return hpAxios.post<string>(userAPI.LoginValidate, data)
}

// 手机登录第二步 获取手机验证码
export function getLoginValidateCode(data: string) {
  return hpAxios.post<string>(
    userAPI.GetLoginValidateCode + '?accessToken=' + data
  )
}

export function loginSubmit(
  isPhoneLogin: boolean = false,
  data: ILoginRequest | IPhoneLoginRequest
) {
  return hpAxios.post<ILoginResponse>(
    isPhoneLogin ? userAPI.PhoneLogin : userAPI.Login,
    data
  )
}

//
// 忘记密码第一步 行为验证
export function forgetValidate(data: IValidateRequest) {
  return hpAxios.post<string>(userAPI.ForgetValidate, data)
}

// 忘记密码第二步 获取手机验证码
export function getForgetValidateCode(data: string) {
  return hpAxios.post<string>(
    userAPI.GetForgetValidateCode + '?accessToken=' + data
  )
}

// // 忘记密码第三步 完成
export function forgetSubmit(data: IForgetSubmitRequest) {
  return hpAxios.post<IForgetValidateResponse>(userAPI.ForgetSubmit, data)
}

// export function forgetSubmit(data: IForgetSubmitRequest) {
//   return service.post<boolean>({
//     url: userAPI.ForgetSubmit,
//     data,
//     showLoading: true
//   })
// }
//

// 更新生日 完成
export function updateBirthday(data: IValidateUpdateBirdthdayRequest) {
  return hpAxios.post<IForgetValidateResponse>(
    `${userAPI.UpdateBirthday}?birthday=${data.birthday}`
  )
}

// 更新手机号
export function updateTelephone(data: IUpdateTelephoneRequest) {
  return hpAxios.post<boolean>(userAPI.UpdateTelephone, data)
}

// 提现短信验证
export function setWithdrawVal(data: ISetWithdrawValRequest) {
  return hpAxios.post<Boolean>(
    `${userAPI.SetWithdrawVal}?withdrawVal=${data.withdrawVal}&code=${data.code}`
  )
}
// export function setWithdrawVal(params: ISetWithdrawValRequest) {
//   return service.post<Boolean>({
//     url: userAPI.SetWithdrawVal,
//     params
//   })
// }

//
// // 修改密码
export function resetPassword(data: IResetPassword) {
  return hpAxios.post<string>(userAPI.ResetPassword, data)
}
// export function resetPassword(data: IResetPassword) {
//   return service.post<boolean>({
//     url: userAPI.ResetPassword,
//     data,
//     showLoading: true
//   })
// }
//
// 通用获取验证码
export function getSmsCode(data: IGetSmsCodeRequest) {
  return hpAxios.post<string>(userAPI.GetSmsCode, data)
}

// 通用校验验证码
export function validateSmsCode(data: IValidateSmsCodeRequest) {
  return hpAxios.post<string>(userAPI.ValidateSmsCode, data)
}

//
//
// // 检查用户状态
// export function checkStatus() {
//   return service.get({
//     url: userAPI.CheckStatus
//   })
// }
//
// 用户登出
export function logout() {
  return hpAxios.get(userAPI.Logout)
}

// 上报异常域名
export function reportDomain(data: IReportDomainRequest) {
  return hpAxios.post<IReportDomainResponse>(userAPI.reportDomain, data)
}

// 获取域名列表
export function getDomains() {
  return hpAxios.get<IGetDomainsDomainResponse>(userAPI.getDomains)
}
