import { useEffect, useMemo, useRef, useState } from 'react'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { useUserBalance } from '@/hp/querys/user'
import { ILastWithdrawOrderRes } from '@/hp/service/withdraw/types'
import { ILastDepositOrderRes } from '@/hp/service/deposit/types'
import { UseQueryResult } from '@tanstack/react-query'
import { AxiosResponse } from 'axios'

export enum PageType {
  EMPTY = 0,
  FORM = 1,
  DETAILS = 2,
}

export function useOrderPage(
  useLastOrder:
    | (() => UseQueryResult<AxiosResponse<ILastDepositOrderRes, any>, Error>)
    | (() => UseQueryResult<AxiosResponse<ILastWithdrawOrderRes, any>, Error>),
  existOrderKey: string
) {
  const [pageType, setPageType] = useState(PageType.EMPTY)

  const { data, isLoading, refetch } = useLastOrder()

  //  是否存在订单
  useEffect(() => {
    if (data && data.data) {
      setPageType(data.data[existOrderKey] ? PageType.DETAILS : PageType.FORM)
      if (data.data[existOrderKey]) {
        setFormLoading(false)
      }
    }
  }, [data, existOrderKey])

  const [formLoading, setFormLoading] = useState(false)
  const [reFetching, setReFetching] = useState(false)
  const showLoading = useMemo(() => {
    return isLoading || reFetching || formLoading
  }, [formLoading, isLoading, reFetching])

  // 重新获取用户余额相关
  const [shouldFetchBalance, setShouldFetchBalance] = useState(false)
  const { user } = useAuthenticate()
  const { refetch: refetchUserBalance } = useUserBalance(user?.id || 0)
  useEffect(() => {
    if (shouldFetchBalance) {
      refetchUserBalance()
      setShouldFetchBalance(false)
    }
  }, [user?.id, shouldFetchBalance, refetchUserBalance])

  // 轮询获获取订单状态
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }
  useEffect(() => {
    if (pageType === PageType.DETAILS) {
      timerRef.current = setInterval(async () => {
        try {
          const { data } = await refetch()
          if (!data?.data[existOrderKey]) {
            setShouldFetchBalance(true)
          }
        } catch (e) {}
      }, 10000)
    } else {
      clearTimer()
    }
    return clearTimer
  }, [data?.data, existOrderKey, pageType, refetch])

  const onFormSubmit = async () => {
    setReFetching(true)
    try {
      await refetch()
      setPageType(PageType.DETAILS)
    } catch (e) {
    } finally {
      setReFetching(false)
    }
  }

  const onBack = () => {
    setPageType(PageType.FORM)
  }

  return {
    pageType,
    setFormLoading,
    onFormSubmit,
    onBack,
    showLoading,
    data,
  }
}
