import StepHeading from '@/app/(auth)/wallet/components/StepHeading'
import CardList from '@/app/(auth)/wallet/components/CardList'
import { useLocale } from '@/hp/component/Locale'
import styles from './Form.module.scss'
import { amountFilter } from '@/utils/common'
import { useWithdrawData, useWithdrawSubmit } from '@/hp/querys/withdraw'
import React, { useEffect, useMemo, useState } from 'react'
import FormInput from '@/app/(auth)/wallet/components/FormInput'
import QuickAmounts from '@/app/(auth)/wallet/components/QuickAmounts'
import { Card, IWithdrawInfo } from '@/hp/service/withdraw/types'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Form as FormUi,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import BaseButton from '@/components/BaseButton'
import Empty from '@/app/(auth)/wallet/components/Empty'
import { Dialog, DialogClose, DialogContent } from '@/components/ui/dialog'
import OPTDialog from '@/components/OPTDialog'
import { Tabs, TabsList, TabsTrigger } from '@radix-ui/react-tabs'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

type EmptyType = 0 | 1 | 2 | 3 | 4

type PromptType = 0 | 1 | 2 | 3

const WithdrawEmpty = ({
  type,
  withdrawInfo,
}: {
  type: EmptyType
  withdrawInfo?: IWithdrawInfo
}) => {
  const t = useLocale()

  return (
    <Empty>
      {type === 1 && (
        <>
          <p>{t('global.failedToLoad')}</p>
          <p>{t('global.failedToLoadTips')}</p>
        </>
      )}
      {type === 4 && (
        <>
          <p>{t('wallet.withdraw.maintenance')}</p>
          <p>{t('global.contactServiceTips')}</p>
        </>
      )}
      {type === 2 && (
        <>
          <p>{t('wallet.withdraw.unableWithdraw')}</p>
          <p>
            {t('wallet.withdraw.leftAmount')}{' '}
            {amountFilter(withdrawInfo?.leftAmount)}VND
          </p>
        </>
      )}
      {type === 3 && (
        <>
          <p>{t('wallet.withdraw.unableWithdrawForLevel')}</p>
          <p>{t('global.contactServiceTips')}</p>
        </>
      )}
    </Empty>
  )
}

const PromptDialog = ({
  showPromptType,
  withdrawInfo,
  ...props
}: {
  showPromptType: PromptType
  withdrawInfo: IWithdrawInfo
  onOpenChange: (open: boolean) => void
  open: boolean
}) => {
  const t = useLocale()

  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(props.open)
  }, [props.open])

  const onOpenChange = (open: boolean) => {
    setOpen(open)
    props.onOpenChange(open)
  }

  // 今日提现剩余额度
  const remainingAmountLimit = useMemo(() => {
    const limit =
      (withdrawInfo?.config?.dayLimitAmount ?? 0) -
      (withdrawInfo?.withdrawSumAmount ?? 0)
    return limit > 0 ? limit : 0
  }, [withdrawInfo])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`${styles.promptDialog} sm:max-w-[374px]`}>
        {showPromptType === 1 && (
          <>
            <p className={styles.title}>HẾT GIỜ</p>
            <p className={styles.limitTitle}>
              {t('wallet.withdraw.noCountLimit')}
            </p>
          </>
        )}

        {showPromptType === 2 && (
          <>
            <p className={styles.title}>SỐ DƯ TIỀN KHÔNG ĐỦ</p>
            <p className={styles.limitTitle}>
              {t('wallet.withdraw.noAmountLimit')}
            </p>
            {withdrawInfo && (
              <p className={styles.limitAmount}>{remainingAmountLimit}</p>
            )}
          </>
        )}

        <div className={styles.withdrawGuide}>
          <p>{t('wallet.withdraw.prcoeed')}</p>
          <i></i>
        </div>

        <div className={styles.footer}>
          <DialogClose asChild>
            <BaseButton icon={'confirm'}>{t('global.confirm')}</BaseButton>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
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

function Form(props: {
  onSubmit: () => void
  onLoadingChange: (loading: boolean) => void
}) {
  const t = useLocale()

  const { data, error, isFetching, refetch, isLoading } = useWithdrawData()

  // loading状态提升到父组件使用
  useEffect(() => {
    props.onLoadingChange(isLoading)
  }, [props, isLoading])

  const withdrawInfo = useMemo(() => {
    return data?.data
  }, [data?.data])

  // 页面显示状态 0 正常，1 无数据/加载失败 2 用户提现流水不足 3 当前会员层级不可提现 ... 4 提现维护
  const [showEmptyType, setShowEmptyType] = useState<EmptyType>(0)
  useEffect(() => {
    if (withdrawInfo) {
      if (withdrawInfo.leftAmount) {
        setShowEmptyType(2)
      }
      if (!withdrawInfo.bankWithdrawOpen) {
        setShowEmptyType(4)
      }
    }

    // @ts-ignore
    if (error && error.code === 2078) {
      setShowEmptyType(3)
    }
  }, [error, withdrawInfo])

  const [activeTab, setActiveTab] = useState('Fiat')
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const limit = useMemo(() => {
    if (activeTab === 'Fiat') {
      return {
        minAmount: withdrawInfo?.minAmount || 0,
        maxAmount: withdrawInfo?.maxAmount || 0,
      }
    } else {
      return {
        minAmount: withdrawInfo?.usdtMinAmount || 0,
        maxAmount: withdrawInfo?.usdtMaxAmount || 0,
      }
    }
  }, [withdrawInfo, activeTab])

  const formSchema = useMemo(() => {
    return z.object({
      amount: z
        .string()
        .nonempty(t('wallet.withdraw.amountValidate'))
        // 可提现余额不足
        .refine((v) => +v <= (withdrawInfo?.balance ?? 0), {
          message: t('wallet.point'),
        })
        // 不满足提现限额
        .refine((v) => validateAmount(v, limit?.minAmount, limit?.maxAmount), {
          message: t('wallet.withdraw.limitValidate'),
        }),
    })
  }, [limit?.maxAmount, limit?.minAmount, t, withdrawInfo?.balance])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: '',
    },
    mode: 'all',
  })

  const formModel = form.watch()

  const onAmountChange = (amount: number | string) => {
    form.setValue('amount', String(amount), { shouldValidate: true })
  }

  // 用户上一次选中的提现银行卡
  const selectedIndex = useMemo(() => {
    const index = withdrawInfo?.cardList.findIndex((v) => v.selected) || 0
    return index > 0 ? index : 0
  }, [withdrawInfo?.cardList])

  const [activeBank, setActiveBank] = useState<Card | null>(null)

  const onSelectBank = (value: Card) => {
    setActiveBank(value)
  }

  const [loading, setLoading] = useState(false)

  const disabled = useMemo(() => {
    let keys = Object.keys(formModel)
    type T = keyof typeof formModel
    if (activeTab === 'Fiat') {
      return (
        keys.some((k) => {
          return form.getFieldState(k as T).invalid || !formModel[k as T]
        }) ||
        !activeBank ||
        !withdrawInfo?.cardList.length
      )
    } else {
      return (
        keys.some((k) => {
          return form.getFieldState(k as T).invalid || !formModel[k as T]
        }) ||
        !activeBank ||
        !withdrawInfo?.usdtList.length
      )
    }
  }, [
    activeBank,
    form,
    formModel,
    withdrawInfo?.cardList,
    activeTab,
    withdrawInfo?.usdtList,
  ])

  // 提交后的提示弹框 0 不显示 1 提现次数 2 提现额度 3 提现手续费
  const [showPromptType, setShowPromptType] = useState<PromptType>(0)
  const [showPromptDialog, setShowPromptDialog] = useState(false)

  // 短信验证码弹框
  const [showCaptchaPhone, setShowCaptchaPhone] = useState(false)

  const { mutate: submitMutate } = useWithdrawSubmit()

  const onSubmit = () => {
    if (withdrawInfo) {
      const {
        withdrawTimes = 0,
        withdrawSumAmount = 0,
        config,
        needSms,
      } = withdrawInfo
      if (config) {
        const { dayLimitCount = 0, dayLimitAmount = 0 } = config
        // 用户当日的提现次数
        if (withdrawTimes >= dayLimitCount) {
          setShowPromptType(1)
          setShowPromptDialog(true)
          return
        }

        // 用户当日的提现额度
        if (+formModel.amount + withdrawSumAmount > dayLimitAmount) {
          setShowPromptType(2)
          setShowPromptDialog(true)
          return
        }
      }

      // 短信验证
      if (needSms) {
        setShowCaptchaPhone(true)
        return
      }

      submit()
    }
  }

  const submit = (code?: string) => {
    return new Promise<void>((resolve, reject) => {
      let params = {
        amount: +formModel.amount,
        coin: withdrawInfo?.coin!,
        cardId: activeBank?.cardId!,
        usdtId: activeBank?.id!,
      }
      if (code) {
        params = Object.assign({}, params, { code })
      }

      setLoading(true)
      submitMutate(params, {
        onSuccess: () => {
          props.onSubmit()
          setShowCaptchaPhone(false)
          resolve()
        },
        onError: () => {
          reject()
        },
        onSettled: () => setLoading(false),
      })
    })
  }

  const changeTab = (tab: string) => {
    // 使用 URLSearchParams 来处理查询参数
    let queryParams = new URLSearchParams(
      searchParams ? searchParams : undefined
    )
    queryParams.set('activeTab', tab) // 设置新的 activeTab 参数，自动替换已存在的同名参数

    // 构造新的 URL
    const url = `${pathname}?${queryParams.toString()}`
    setActiveTab(tab)
    router.push(url)
  }

  return withdrawInfo && !showEmptyType ? (
    <div className={styles.formWrap}>
      <Tabs value={activeTab} onValueChange={changeTab}>
        <TabsList
          className={`${styles['tabs-list']} ${activeTab === 'Cryptocurrency' ? styles['active'] : ''}`}
        >
          <TabsTrigger
            value={'Fiat'}
            className={`${styles['tabs-trigger']} ${activeTab === 'Fiat' ? styles['active'] : ''}`}
          >
            <span className={styles['trigger-text']}>
              {t('profile.payment.tab.fiat')}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value={'Cryptocurrency'}
            className={`${styles['tabs-trigger']} ${activeTab === 'Cryptocurrency' ? styles['active'] : ''}`}
          >
            <span className={styles['trigger-text']}>
              {t('profile.payment.tab.cryptocurrency')}
            </span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <FormUi {...form}>
        <div className={styles.balance}>
          <span>
            {t('wallet.currentBalance')} {amountFilter(withdrawInfo.balance)}{' '}
            {data?.data.coin}
          </span>

          <i
            onClick={() => !isFetching && refetch()}
            className={isFetching ? 'rotating' : ''}
          ></i>
        </div>

        <StepHeading index={1} text={t('wallet.step1.title.down')} />

        <CardList
          list={
            activeTab === 'Fiat'
              ? withdrawInfo.cardList
              : withdrawInfo.usdtList || []
          }
          activeTab={activeTab}
          selectedIndex={selectedIndex}
          onChange={onSelectBank}
        />

        <StepHeading index={2} text={t('wallet.step2.title.down')} />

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
                    minAmount: amountFilter(limit.minAmount),
                    maxAmount: amountFilter(limit.maxAmount),
                  })}
                  highlight
                />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <QuickAmounts
          amounts={withdrawInfo.recommendAmount}
          amount={formModel.amount}
          onChange={(amount) => onAmountChange(amount)}
        />

        <div className={styles.bottomActions}>
          <BaseButton
            type="submit"
            icon="in"
            disabled={disabled}
            loading={loading}
            onClick={onSubmit}
          >
            {t('global.withdraw')}
          </BaseButton>
        </div>
      </FormUi>

      <PromptDialog
        showPromptType={showPromptType}
        withdrawInfo={withdrawInfo}
        onOpenChange={(v) => setShowPromptDialog(v)}
        open={showPromptDialog}
      />

      <OPTDialog
        open={showCaptchaPhone}
        onOpenChange={(v) => setShowCaptchaPhone(v)}
        type="withdraw"
        fetchMethod={submit}
      />
    </div>
  ) : (
    <WithdrawEmpty type={showEmptyType} withdrawInfo={withdrawInfo} />
  )
}

export default Form
