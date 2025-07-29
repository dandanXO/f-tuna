import {
  useQuery,
  useMutation,
  UseMutationOptions,
} from '@tanstack/react-query'
import {
  depositCancel,
  depositSubmitInside,
  depositSubmitOutside,
  getDepositInfos,
  getLastDepositOrder,
} from '@/hp/service/deposit'
import { flatten, max, min } from 'lodash-es'
import {
  IDepositSubmitInsideReq,
  IDepositSubmitInsideRes,
  IDepositSubmitOutsideReq,
  IDepositSubmitOutsideRes,
  ILastDepositCancelReq,
  IPaymentInfo,
} from '@/hp/service/deposit/types'
import { AxiosResponse } from 'axios'

export interface IPay extends IPaymentInfo {
  minAmount?: number
  maxAmount?: number
}

// 充值订单信息
export const useLastDepositOrder = () => {
  return useQuery({
    queryKey: ['deposit', 'order'],
    queryFn: () => getLastDepositOrder(),
    refetchOnMount: 'always',
  })
}

// 充值渠道信息
export const useDepositInfos = () => {
  return useQuery({
    queryKey: ['deposit', 'infos'],
    queryFn: async () => {
      const { data } = await getDepositInfos()
      let list: IPay[] = []
      if (data && data.paymentInfos && data.paymentInfos.length) {
        list = data.paymentInfos.map((item: IPay) => {
          // 获取该支付方式限额
          const { merchantList } = item
          if (!merchantList?.length) {
            return item
          }
          const arr = flatten(
            merchantList?.map((v) => [
              v.minAmount as number,
              v.maxAmount as number,
            ])
          )
          return Object.assign({}, item, {
            minAmount: min(arr),
            maxAmount: max(arr),
          })
        })
      }
      return {
        list,
        isFirst: data.isFirst,
      }
    },
    refetchOnMount: 'always',
  })
}

// 充值提交
export const useDepositSubmit = (
  options?: UseMutationOptions<
    AxiosResponse<
      IDepositSubmitInsideRes | IDepositSubmitOutsideRes,
      IDepositSubmitInsideReq | IDepositSubmitOutsideReq
    >,
    Error,
    {
      innerPay: boolean
      data: IDepositSubmitInsideReq | IDepositSubmitOutsideReq
    }
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['deposit', 'submit'],
    mutationFn: ({ innerPay, data }) => {
      return innerPay ? depositSubmitInside(data) : depositSubmitOutside(data)
    },
  })
}

// 取消充值
export const useDepositCancel = (
  options?: UseMutationOptions<
    AxiosResponse<any | ILastDepositCancelReq>,
    Error,
    ILastDepositCancelReq
  >
) => {
  return useMutation({
    ...options,
    mutationKey: ['deposit', 'cancel'],
    mutationFn: (data) => {
      return depositCancel(data)
    },
  })
}
