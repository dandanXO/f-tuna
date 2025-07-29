export interface Result<T = any> {
  total: number
  code: number
  data: T
  message: string
}

export interface PaginationResult<T> {
  current: number
  total: number
  validBetAmount: number
  profit: number
  records: T
  pages: number
}

export interface IPaginationProps {
  current?: number
  size?: number
  total?: number
}

export enum EmailCodeSendType {
  Register = 1,
  RegisterReSend = 2,
  UpdateEmail = 3,
  UpdateEmailReSend = 4,
  ForgetPass = 5,
  ForgetPassReSend = 6,
  BindEmail = 7,
  BindEmailReSend = 8,
}
