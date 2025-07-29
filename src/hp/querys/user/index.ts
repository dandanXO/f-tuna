import {
  useMutation,
  UseMutationOptions,
  useQuery,
} from '@tanstack/react-query'
import {
  forgetSubmit,
  forgetValidate,
  getForgetValidateCode,
  getLoginValidateCode,
  getSmsCode,
  getUserBalance,
  getValidateCode,
  loginSubmit,
  loginValidate,
  logout,
  regSubmit,
  regValidate,
  resetPassword,
  setWithdrawVal,
  updateBirthday,
  fetchUserInfo,
  updateTelephone,
} from '@/hp/service/user'
import {
  IForgetSubmitRequest,
  IGetSmsCodeRequest,
  ILoginRequest,
  ILoginResponse,
  IPhoneLoginRequest,
  IRegSubmitRequest,
  IRegSubmitResponse,
  IResetPassword,
  ISetWithdrawValRequest,
  IUpdateTelephoneRequest,
  IValidateRequest,
  IValidateUpdateBirdthdayRequest,
} from '@/hp/service/user/types'
import { AxiosResponse } from 'axios'

export const useUserInfo = (enable: boolean) => {
  return useQuery({
    queryKey: ['user', 'info'],
    queryFn: fetchUserInfo,
    enabled: enable,
  })
}

export const useUserBalance = (userId: number) => {
  return useQuery({
    queryKey: ['user', 'balance', userId],
    queryFn: getUserBalance,
    enabled: !!userId,
  })
}

export type ILoginSubmitData =
  | {
      isPhoneLogin: false
      data: ILoginRequest
    }
  | {
      isPhoneLogin: true
      data: IPhoneLoginRequest
    }
export const useLoginMutation = (
  options: UseMutationOptions<
    AxiosResponse<ILoginResponse, IPhoneLoginRequest>,
    Error,
    ILoginSubmitData
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'login'],
    mutationFn: ({ isPhoneLogin, data }) => {
      return loginSubmit(isPhoneLogin, data)
    },
  })
}

export const useLogoutMutation = (
  options: UseMutationOptions<AxiosResponse<any, any>, Error, any>
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'logout'],
    mutationFn: () => {
      return logout()
    },
  })
}
// 手机登陆第一步 行为验证
export const useLoginValidateMutation = (
  options?: UseMutationOptions<
    AxiosResponse<string, IValidateRequest>,
    Error,
    IValidateRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'loginValidate'],
    mutationFn: (data) => {
      return loginValidate(data)
    },
  })
}
// 手机登录第二步 获取手机验证码
export const useGetLoginValidateCodeMutation = (
  options?: UseMutationOptions<AxiosResponse<string, string>, Error, string>
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'getLoginValidateCode'],
    mutationFn: (data) => {
      return getLoginValidateCode(data)
    },
  })
}

// 注册第一步 行为验证
export const useRegValidateMutation = (
  options?: UseMutationOptions<
    AxiosResponse<string, IValidateRequest>,
    Error,
    IValidateRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'regValidate'],
    mutationFn: (data) => {
      return regValidate(data)
    },
  })
}

// 注册第二步 获取手机验证码
export const useGetRegValidateCodeMutation = (
  options?: UseMutationOptions<AxiosResponse<string, string>, Error, string>
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'getValidateCode'],
    mutationFn: (data) => {
      return getValidateCode(data)
    },
  })
}

// 注册第三步 提交
export const useRegSubmitMutation = (
  options?: UseMutationOptions<
    AxiosResponse<IRegSubmitResponse, IRegSubmitRequest>,
    Error,
    IRegSubmitRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'regSubmit'],
    mutationFn: (data) => {
      return regSubmit(data)
    },
  })
}

// 忘记密码第一步 行为验证
export const useForgotValidateMutation = (
  options?: UseMutationOptions<
    AxiosResponse<string, IValidateRequest>,
    Error,
    IValidateRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'forgetValidate'],
    mutationFn: (data) => {
      return forgetValidate(data)
    },
  })
}

// 忘记密码第二步 获取手机验证码
export const useForgotValidateCode = (
  options?: UseMutationOptions<AxiosResponse<string, string>, Error, string>
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'getForgetValidateCode'],
    mutationFn: (data) => {
      return getForgetValidateCode(data)
    },
  })
}

// 忘记密码第三步 提交
export const useForgotSubmitMutation = (
  options?: UseMutationOptions<
    AxiosResponse<string, IForgetSubmitRequest>,
    Error,
    IForgetSubmitRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'forgetSubmit'],
    mutationFn: (data) => {
      return forgetSubmit(data)
    },
  })
}

// 通用获取验证码
// 提现：withdraw 删除银行卡 deleteBankCard 提现短信验证开关 withdrawValEnabled 绑定银行卡 bindBankCard
export const useGetCommonSmsCode = (
  options?: UseMutationOptions<AxiosResponse, Error, IGetSmsCodeRequest>
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'getCommonSmsCode'],
    mutationFn: (data) => {
      return getSmsCode(data)
    },
  })
}

// 更新用户生日
export const useUpdateUserBirthday = (
  options?: UseMutationOptions<
    AxiosResponse,
    Error,
    IValidateUpdateBirdthdayRequest
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'updateBirthday'],
    mutationFn: (data) => {
      return updateBirthday(data)
    },
  })
}

// 短信验证开关
export const useSetWithdrawVal = (
  options?: UseMutationOptions<AxiosResponse, Error, ISetWithdrawValRequest>
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'setWithdrawVal'],
    mutationFn: (data: ISetWithdrawValRequest) => {
      return setWithdrawVal(data)
    },
  })
}

// 重置密码
export const useResetPassword = (
  options?: UseMutationOptions<AxiosResponse, Error, IResetPassword>
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'resetPassword'],
    mutationFn: (data: IResetPassword) => {
      return resetPassword(data)
    },
  })
}

export const useLogout = () => {
  return useMutation({
    mutationKey: ['user', 'logout'],
    mutationFn: (data: IResetPassword) => {
      return logout()
    },
  })
}

// 更新用户手机号
export const useUpdateUserTelephone = (
  options?: UseMutationOptions<AxiosResponse, Error, IUpdateTelephoneRequest>
) => {
  return useMutation({
    ...options,
    mutationKey: ['user', 'updateTelephone'],
    mutationFn: (data: IUpdateTelephoneRequest) => {
      return updateTelephone(data)
    },
  })
}
