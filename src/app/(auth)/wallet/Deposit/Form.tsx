import styles from './Form.module.scss'
import React, {
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { IPay, useDepositInfos, useDepositSubmit } from '@/hp/querys/deposit'
import { debounce, maxBy } from 'lodash-es'
import {
  Form as FormUi,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import StepHeading from '@/app/(auth)/wallet/components/StepHeading'
import PayList from '@/app/(auth)/wallet/components/PayList'
import FormInput from '@/app/(auth)/wallet/components/FormInput'
import QuickAmounts from '@/app/(auth)/wallet/components/QuickAmounts'
import BaseButton from '@/components/BaseButton'
import { amountFilter } from '@/utils/common'
import { useLocale } from '@/hp/component/Locale'
import { IChannel } from '@/hp/service/deposit/types'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import recordEvent from '@/hp/utils/recordEvent'
import Empty from '@/app/(auth)/wallet/components/Empty'

const DepositEmpty = ({
  type,
  reloadButton,
}: {
  reloadButton?: React.ReactNode
  type?: number // 1 加载失败 2 无充值方式
}) => {
  const t = useLocale()
  return (
    <Empty>
      {type === 1 && (
        <>
          <p>{t('global.failedToLoad')}</p>
          <p>{t('global.failedToLoadTips')}</p>

          {reloadButton && reloadButton}
        </>
      )}

      {type === 2 && (
        <>
          <p>{t('wallet.deposit.noDataTitle')}</p>
          <p>{t('wallet.deposit.noDataText')}</p>
          <p>{t('global.contactServiceTips')}</p>
        </>
      )}
    </Empty>
  )
}

const validateAmount = (
  val: number | string,
  minAmount: number = 0,
  maxAmount: number = 0
) => {
  val = Number(val)
  if (!val) {
    return false
  }
  if (val < minAmount || val > maxAmount) {
    return false
  }
  return true
}
const validateName = (val: string) => {
  if (!/^[A-Za-z\u00C0-\u1EF9\s.]*$/.test(val)) {
    return false
  }

  return val
}

function Form(props: {
  onSubmit: () => void
  onLoadingChange: (loading: boolean) => void
}) {
  const t = useLocale()

  const { data, error, isFetching, refetch, isLoading } = useDepositInfos()

  // loading状态提升到父组件使用
  useEffect(() => {
    props.onLoadingChange(isLoading)
  }, [props, isLoading])

  const payList = useMemo(() => data?.list ?? [], [data])
  const isFirst = useMemo(() => data?.isFirst, [data])
  const [showEmptyType, setShowEmptyType] = useState(0)
  useEffect(() => {
    if (error) {
      setShowEmptyType(1)
    }
    if (data && !payList.length) {
      setShowEmptyType(2)
    }
  }, [data, error, payList.length])

  useEffect(() => {
    if (isFirst !== undefined) {
      // 充值打开页面埋点事件
      recordEvent.record(isFirst ? 'firstDepositOpen' : 'depositOpen')
    }
  }, [isFirst])

  const { mutate: submitMutate } = useDepositSubmit()

  const [activePay, setActivePay] = useState<IPay>({})

  const formSchema = useMemo(() => {
    return z.object({
      amount: z
        .string()
        .refine((v) => !!v, { message: t('wallet.deposit.amountValidate') })
        .refine(
          (v) => validateAmount(v, activePay.minAmount, activePay.maxAmount),
          {
            message: t('wallet.deposit.limitValidate'),
          }
        ),
      name: z
        .string()
        .refine((v) => !!v, { message: t('wallet.deposit.nameValidateReg') })
        .refine(validateName, {
          message: t('wallet.deposit.nameValidateReg'),
        }),
    })
  }, [activePay.maxAmount, activePay.minAmount, t])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: '',
      name: '',
    },
    mode: 'all',
  })

  const formModel = form.watch()

  useEffect(() => {
    if (payList.length) {
      setActivePay(payList[0])
    }
  }, [payList])

  const onSelectPay = useCallback((v: SetStateAction<IPay>) => {
    setActivePay(v)
  }, [])

  // 切换充值方式时触发表单校验
  useEffect(() => {
    if (form.formState.isDirty) {
      form.trigger()
    }
  }, [activePay, form])

  const activeChannel = useMemo(() => {
    const { merchantList } = activePay
    if (merchantList?.length) {
      const { amount } = formModel
      const filterArr = merchantList.filter(
        (v) => +amount >= (v.minAmount ?? 0) && +amount <= (v.maxAmount ?? 0)
      )
      return maxBy(filterArr, (o) => o.cyclePriority)
    }
  }, [activePay, formModel])

  const onAmountChange = (amount: number | string) => {
    form.setValue('amount', String(amount), { shouldValidate: true })
  }

  // const onAmountInputChange = useCallback(
  //   debounce((amount: number | string) => {
  //     requestAnimationFrame(() => {
  //       form.setValue('amount', String(amount), { shouldValidate: true })
  //     })
  //   }, 50),
  //   []
  // )
  //
  // const onNameInputChange = useCallback(
  //   debounce((name: string) => {
  //     requestAnimationFrame(() => {
  //       form.setValue('name', name, { shouldValidate: true })
  //     })
  //   }, 50),
  //   []
  // )

  const onAmountInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const amount = event.target.value
      onAmountChange(amount)
    },
    [onAmountChange]
  )

  const onNameInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const name = event.target.value
      form.setValue('name', name, { shouldValidate: true })
    },
    [form]
  )

  const [loading, setLoading] = useState(false)

  const disabled = useMemo(() => {
    let keys = ['amount']
    if (activeChannel?.needName) {
      keys.push('name')
    }

    return keys.some((k) => {
      type K = keyof typeof formModel
      return form.getFieldState(k as K).invalid || !formModel[k as K]
    })
  }, [activeChannel?.needName, form, formModel])

  const onSubmit = () => {
    // 充值提交埋点事件
    if (isFirst) {
      recordEvent.record('firstDepositSubmit', { amount: formModel.amount })
    } else {
      recordEvent.record('depositSubmit', { amount: formModel.amount })
    }

    const {
      rechargeAppId,
      needName,
      innerPay = false,
    } = activeChannel as IChannel

    let params = {
      rechargeAppId: rechargeAppId!,
      paymentId: activePay.paymentId!,
      amount: +formModel.amount,
    }
    if (needName) {
      params = Object.assign({}, params, {
        name: formModel.name,
      })
    }

    setLoading(true)

    submitMutate(
      {
        innerPay,
        data: params,
      },
      {
        onSuccess: ({ data }) => {
          if (!innerPay) {
            const newWindow = window.open('_blank') as Window
            if (data.redirectUrl) {
              newWindow.location.href = data.redirectUrl
            } else {
              newWindow.document.write(data.html)
            }
          }
          props.onSubmit()
        },
        onSettled: () => {
          setLoading(false)
        },
      }
    )
  }

  return payList.length ? (
    <div className={styles.formWrap}>
      <FormUi {...form}>
        <form className="space-y-8">
          <StepHeading index={1} text={t('wallet.step1.title.up')} />

          <PayList onSelect={onSelectPay} list={payList} />

          <StepHeading index={2} text={t('wallet.step2.title.up')} />

          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <FormInput
                    {...field}
                    type="number"
                    tips={t('wallet.amountInput.limit', {
                      minAmount: amountFilter(activePay.minAmount),
                      maxAmount: amountFilter(activePay.maxAmount),
                    })}
                    highlight
                    onChange={onAmountInputChange}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          {activePay.recommendAmount && (
            <QuickAmounts
              amounts={activePay.recommendAmount}
              amount={formModel.amount}
              onChange={(amount) => onAmountChange(amount)}
            />
          )}

          {activeChannel?.needName && (
            <>
              <StepHeading index={3} text={t('wallet.step3.title.up')} />
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <FormInput
                        {...field}
                        tips={t('wallet.amountInput.tips')}
                        onChange={onNameInputChange}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
            </>
          )}

          <div className={styles.bottomActions}>
            <BaseButton
              onClick={onSubmit}
              disabled={disabled}
              loading={loading}
              type="submit"
              icon="in"
            >
              {t('global.deposit')}
            </BaseButton>
          </div>
        </form>
      </FormUi>
    </div>
  ) : (
    showEmptyType > 0 && (
      <DepositEmpty
        type={showEmptyType}
        reloadButton={
          <BaseButton
            loading={isFetching}
            onClick={() => refetch()}
            className="mt-5"
          >
            {t('global.reload')}
          </BaseButton>
        }
      />
    )
  )
}

export default Form
