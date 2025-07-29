import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useLocale } from '@/hp/component/Locale'
import { Dialog, DialogContent } from '@radix-ui/react-dialog'
import { Cross2Icon } from '@radix-ui/react-icons'
import styles from './styles.module.scss'
import { getMessageList, updateStatus } from '@/hp/service/message'
import { IGGetAnnouncementRecord } from '@/hp/service/message/type'

type NoticePopupProps = {
  createTime?: number
  title?: string
  message?: string
  id: number
}

interface NoticePopupContextType {
  showNoticePopup: boolean
  setShowNoticePopup: (show: boolean) => void
  noticePopupList: NoticePopupProps[]
  setNoticePopupList: (data: NoticePopupProps[]) => void
  noticePopupActiveIndex: number
  setNoticePopupActiveIndex: (index: number) => void
  applyNoticePopup: (data: NoticePopupProps[], index: number) => void
  getUserNoticePopup: () => void
  noticeIds: number[]
}

export const NoticePopupContext = createContext<NoticePopupContextType | null>(
  null
)

export const useNoticePopup = () => {
  const context = useContext(NoticePopupContext)
  if (!context) {
    throw new Error('useContext must be used within a NoticePopupProvider')
  }
  return context
}

export const NoticePopupProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [showNoticePopup, setShowNoticePopup] = useState(false)
  const [noticePopupList, setNoticePopupList] = useState<NoticePopupProps[]>([])
  const [noticePopupActiveIndex, setNoticePopupActiveIndex] = useState(0)
  const noticeIds = useRef([]) as React.MutableRefObject<number[]>

  const applyNoticePopup = (data: NoticePopupProps[], index: number) => {
    setNoticePopupList(data)
    setNoticePopupActiveIndex(index)
    noticeIds.current = []
    if (data.length) setShowNoticePopup(true)
  }

  // 获取会员消息强弹窗
  const getUserNoticePopup = async () => {
    try {
      const data = await getMessageList({
        messageType: 0,
        size: 10,
        current: 1,
      })
      if (data && data?.records && data?.records?.length) {
        const arr: IGGetAnnouncementRecord[] = data.records
        const noticeData = arr
          .filter((item) => item.isPopup && item.status === 1)
          .map((item) => {
            return {
              createTime: item.createTime,
              title: item.title,
              message: item.message,
              id: item.id,
            }
          })
        applyNoticePopup(noticeData, 0)
      }
    } catch (e) {}
  }

  return (
    <NoticePopupContext.Provider
      value={{
        showNoticePopup,
        setShowNoticePopup,
        noticePopupList,
        setNoticePopupList,
        noticePopupActiveIndex,
        setNoticePopupActiveIndex,
        applyNoticePopup,
        getUserNoticePopup,
        noticeIds: noticeIds.current,
      }}
    >
      {children}
    </NoticePopupContext.Provider>
  )
}
// 是否已读
const hasReads = async (id: number) => {
  await updateStatus(id)
}

const NoticePopup = () => {
  const t = useLocale()
  const context = useContext(NoticePopupContext)
  if (!context) {
    throw new Error('useContext must be used within a NoticePopupProvider')
  }
  const {
    showNoticePopup,
    setShowNoticePopup,
    noticePopupList,
    noticePopupActiveIndex,
    setNoticePopupActiveIndex,
    noticeIds,
  } = useNoticePopup()

  const activeNotice = useMemo(() => {
    return noticePopupList[noticePopupActiveIndex] || null
  }, [noticePopupActiveIndex, noticePopupList])
  // const noticeIds = useRef([]) as React.MutableRefObject<number[]>
  useEffect(() => {
    const id = activeNotice?.id as number
    // console.log(noticeIds)

    if (id && !noticeIds.includes(id)) {
      hasReads(id)
      noticeIds.push(id)
    }
  }, [activeNotice, showNoticePopup, noticeIds])

  const onChange = (direction: 'left' | 'right') => {
    const step = direction === 'left' ? -1 : 1
    let newIndex = noticePopupActiveIndex + step

    if (newIndex < 0) {
      newIndex = 0
    } else if (newIndex >= noticePopupList.length) {
      newIndex = noticePopupList.length - 1
    }

    setNoticePopupActiveIndex(newIndex)
  }

  return (
    <Dialog
      open={showNoticePopup}
      onOpenChange={() => setShowNoticePopup(false)}
    >
      <DialogContent
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50"
        style={{ zIndex: 99 }}
      >
        <div className={styles.noticePopup}>
          <button
            className={styles.close}
            aria-label="Close"
            onClick={() => setShowNoticePopup(false)}
          >
            <Cross2Icon width={24} />
          </button>

          <h3 className={styles.title}>{activeNotice?.title}</h3>

          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: activeNotice?.message || '' }}
          ></div>

          <div className={styles.arrows}>
            {noticePopupActiveIndex > 0 && (
              <span
                onClick={() => onChange('left')}
                className={styles.left}
              ></span>
            )}

            {noticePopupActiveIndex !== noticePopupList.length - 1 && (
              <span
                onClick={() => onChange('right')}
                className={styles.right}
              ></span>
            )}
          </div>

          <button
            onClick={() => setShowNoticePopup(false)}
            className={styles.button}
          >
            {t('global.confirm')}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default NoticePopup
