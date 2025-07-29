'use client'
import {
  createContext,
  useState,
  ReactNode,
  Fragment,
  useContext,
  useEffect,
} from 'react'
import { ILoginResponse } from '@/hp/service/user/types'
export type { ILoginResponse } from '@/hp/service/user/types'
import {
  ILoginSubmitData,
  useLoginMutation,
  useLogoutMutation,
  useUserInfo,
} from '@/hp/querys/user'
import { UseMutationResult } from '@tanstack/react-query'
import { AxiosResponse } from 'axios'
import Cookies from 'js-cookie'
import { checkDomains } from '@/app/utils'
import { reportDomain } from '@/hp/service/user'

type TLoginMutation = UseMutationResult<
  AxiosResponse<ILoginResponse>,
  unknown,
  ILoginSubmitData,
  unknown
>
export enum LoginStatus {
  CHECKING = 'CHECKING',
  LOGGED_IN = 'LOGGED_IN',
  NOT_LOGGED_IN = 'NOT_LOGGED_IN',
}
type TLogoutMutation = UseMutationResult<AxiosResponse, unknown, null, unknown>
type TContext = {
  user?: ILoginResponse
  loginMutation: TLoginMutation
  logoutMutation: TLogoutMutation
  loginStatus: LoginStatus
  refetch: () => void
  // forgotMutation: IForgetSubmitRequest // 先註解目前沒看到有地方實作，之後有需要再加
}

const AuthContext = createContext<TContext | null>(null)

export const useAuthenticate = () => {
  const authenticate: TContext = useContext(AuthContext)!
  if (!authenticate) {
    throw new Error(
      'useAuthenticate must be used within a AuthenticateProvider'
    )
  }
  return authenticate
}

type TProps = {
  children: ReactNode
  onLogin?: (data: ILoginResponse) => Promise<void>
  onLogout?: () => Promise<void>
  initialUser?: ILoginResponse
}
export const AuthProvider = (props: TProps) => {
  const [loginStatus, setLoginStatus] = useState<LoginStatus>(
    LoginStatus.CHECKING
  )

  const [user, setUser] = useState<ILoginResponse | undefined>()

  const { data: userInfo, refetch } = useUserInfo(!!props.initialUser)

  useEffect(() => {
    if (props.initialUser) {
      setLoginStatus(LoginStatus.LOGGED_IN)
    } else {
      setLoginStatus(LoginStatus.NOT_LOGGED_IN)
    }
  }, [props.initialUser])

  useEffect(() => {
    if (userInfo) setUser(userInfo)
  }, [userInfo])

  const loginMutation = useLoginMutation({
    onSuccess: async (data) => {
      await props.onLogin?.(data.data)
      setUser(data.data)
      setLoginStatus(LoginStatus.LOGGED_IN)
      Cookies.set('isLogin', 'true')
      // 上报域名
      const needReportedDomains = await checkDomains()
      const domains = needReportedDomains.map((item) => item.domain)
      domains.length && (await reportDomain({ domain: domains }))
    },
  })
  const logoutMutation = useLogoutMutation({
    onSuccess: async () => {
      await props.onLogout?.()
      setUser(undefined)
      setLoginStatus(LoginStatus.NOT_LOGGED_IN)
      Cookies.set('isLogin', 'false')
    },
  })

  const context: TContext = {
    user,
    loginMutation,
    logoutMutation,
    loginStatus,
    refetch,
  }
  return (
    <AuthContext.Provider value={context}>
      {props.children}
    </AuthContext.Provider>
  )
}

type TConfirmParams = {
  user: ILoginResponse
  logoutMutation: TLogoutMutation
}
type TDenyParams = {
  loginMutation: TLoginMutation
}

type TAuthenticationProps = {
  allow?: (params: TConfirmParams) => JSX.Element
  deny?: (params: TDenyParams) => JSX.Element
  checking?: (params: TContext) => JSX.Element
  children?: (params: TContext) => JSX.Element
}

export const Authentication = (props: TAuthenticationProps) => {
  const authenticate: TContext = useContext(AuthContext)!
  const { user, loginMutation, logoutMutation, loginStatus } = authenticate!
  return [
    <Fragment key="renderProps">
      {loginStatus === LoginStatus.CHECKING && props.checking?.(authenticate)}
      {user &&
        loginStatus === LoginStatus.LOGGED_IN &&
        props.allow?.({
          user,
          logoutMutation,
        })}
      {loginStatus === LoginStatus.NOT_LOGGED_IN &&
        props.deny?.({
          loginMutation,
        })}
    </Fragment>,
    <Fragment key="renderChildren">{props.children?.(authenticate)}</Fragment>,
  ]
}
