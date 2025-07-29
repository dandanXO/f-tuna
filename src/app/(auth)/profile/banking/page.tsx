'use client'
import React, { useState, createContext, useEffect, Fragment } from 'react'
import './index.scss'
import { useLocale } from '@/hp/component/Locale'
import Image from 'next/image'
import BankList from './bankList'
import BaseDialog from '@/components/BaseDialog/BaseDialog'
import Setp1 from './setp/setp1'
import Setp2 from './setp/setp2'
import Setp3 from './setp/setp3'
import { X } from 'lucide-react'
import { AddBankFormData, BankInfosItem } from '@/hp/service/addBank/types'
import Pheader from '../Pheader'
import { Tabs, TabsList, TabsTrigger } from '@radix-ui/react-tabs'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import UsdtSetp1 from './setp/usdtSetp1'
import UsdtSetp2 from './setp/usdtSetp2'
import { useBindedUsdtListQuery } from '@/hp/querys/addBank'
import { useAuthenticate } from '@/hp/component/Authenticate'
import MobileValid from '@/app/(auth)/profile/compontents/MobileValid'

interface VisibleContextValue {
  visible: boolean
  setVisible: (visible: boolean) => void
  setp: number
  setSetp: (setp: number) => void
  formData: AddBankFormData
  setFormData: (data: AddBankFormData) => void
  bankItemData: BankInfosItem | undefined
  setBankItemData: (data: BankInfosItem | undefined) => void
}

export const VisibleContext = createContext<VisibleContextValue>({
  visible: false,
  setVisible: () => {},
  setp: 1,
  setSetp: () => {},
  formData: {
    name: '',
    cardNo: '',
    bankId: '',
    bankName: '',
    code: '',
  },
  setFormData: () => {},
  bankItemData: undefined,
  setBankItemData: () => {},
})

const AddBank = () => {
  const t = useLocale()

  const [visible, setVisible] = useState(false)
  const [mobileVisible, setMobileVisible] = useState(false)
  const [setp, setSetp] = useState(1)
  const [formData, setFormData] = useState<AddBankFormData>({
    name: '',
    cardNo: '',
    bankId: '',
    bankName: '',
    code: '',
  })
  const [bankItemData, setBankItemData] = useState<BankInfosItem>()

  //tabs
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const [activeTab, setActiveTab] = useState(
    searchParams?.get('activeTab') || 'Fiat'
  )

  const { data: usdtData } = useBindedUsdtListQuery({}) // 获取已经绑定的银行卡
  const user = useAuthenticate()
  useEffect(() => {
    user.refetch()
  }, [])

  useEffect(() => {
    if (visible) {
      return
    }
    setSetp(1)
    setVisible(false)
    setFormData({})
  }, [visible])

  const addBank = async () => {
    await user.refetch()
    if (!user.user?.telephone || user.user.telephone === '') {
      setMobileVisible(true)
    } else {
      setVisible(true)
      setSetp(1)
    }
  }
  const onClose = () => {
    setVisible(false)
    setFormData({})
    setMobileVisible(false)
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
  return (
    <>
      <Fragment>
        <Pheader actived="banking" />
        <div className="bank-container">
          <Tabs value={activeTab} onValueChange={changeTab}>
            <TabsList
              className={`tabs-list ${activeTab === 'Cryptocurrency' ? 'active' : ''}`}
            >
              <TabsTrigger
                value={'Fiat'}
                className={`tabs-trigger ${activeTab === 'Fiat' ? 'active' : ''}`}
              >
                <span className="trigger-text">
                  {t('profile.payment.tab.fiat')}
                </span>
              </TabsTrigger>
              <TabsTrigger
                value={'Cryptocurrency'}
                className={`tabs-trigger ${activeTab === 'Cryptocurrency' ? 'active' : ''}`}
              >
                <span className="trigger-text">
                  {t('profile.payment.tab.cryptocurrency')}
                </span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
          {((usdtData?.data?.length === 0 && activeTab === 'Cryptocurrency') ||
            activeTab === 'Fiat') && (
            <div className="add-card">
              <div className="img"></div>
              <div className="number">
                {activeTab === 'Fiat'
                  ? t('profile.payment.addBank')
                  : t('profile.payment.crypto.comfirm.notAddCard')}
              </div>
              <Image
                width={16}
                height={16}
                className="btn"
                src="/addbank/small-icon.svg"
                alt="icon"
                onClick={addBank}
              />
            </div>
          )}
          <BankList />
          <VisibleContext.Provider
            value={{
              visible,
              setVisible,
              setp,
              setSetp,
              formData,
              setFormData,
              bankItemData,
              setBankItemData,
            }}
          >
            <BaseDialog visible={visible}>
              <div className="setp-container">
                <div className="header">
                  <X className="closeIcon" onClick={onClose} />
                </div>
                {setp === 1 && activeTab === 'Fiat' && <Setp1 />}
                {setp === 2 && activeTab === 'Fiat' && <Setp2 />}
                {setp === 3 && <Setp3 />}

                {setp === 1 && activeTab === 'Cryptocurrency' && <UsdtSetp1 />}
                {setp === 2 && activeTab === 'Cryptocurrency' && <UsdtSetp2 />}
              </div>
            </BaseDialog>
          </VisibleContext.Provider>
          {/* <Toaster containerClassName="addBankToaster" /> */}
        </div>
      </Fragment>
      {mobileVisible && (
        <MobileValid
          open={mobileVisible}
          onOpenChange={(open) => {
            setMobileVisible(open)
            if (!open) {
              user.refetch()
            }
          }}
        />
      )}
    </>
  )
}

export default AddBank
