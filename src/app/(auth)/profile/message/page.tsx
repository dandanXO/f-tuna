'use client'
import Image from 'next/image'
import * as React from 'react'
import styles from './page.module.scss'
import { useInfiniteQuery } from '@tanstack/react-query'
import { getMessageList, updateStatus } from '@/hp/service/message'
import dayjs from 'dayjs'
import { IGGetAnnouncementRecord } from '@/hp/service/message/type'
import { Button } from '@/components/ui/button'
import { useEffect } from 'react'
import Pheader from '@/app/(auth)/profile/Pheader'
import { useLocale } from '@/hp/component/Locale'

const Page = () => {
  const t = useLocale()
  const [active, setActive] = React.useState<IGGetAnnouncementRecord>({
    createTime: 0,
    id: 0,
    linkParameters: '',
    message: '',
    messageType: 0,
    type: 0,
    title: '',
  })

  const choseMessage = (mesg: IGGetAnnouncementRecord) => {
    setActive(mesg)
    updateStatusToRead(mesg.id, mesg.statu, mesg.isPopup)
    mesg.status = 0
  }

  const updateStatusToRead = (
    id: number,
    status: number | undefined,
    isPopup: boolean
  ) => {
    if (status && !isPopup) {
      updateStatus(id)
    }
  }

  const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
    queryKey: ['messageList'],
    queryFn: ({ pageParam = 1 }) =>
      getMessageList({ messageType: 0, size: 10, current: pageParam }),
    initialPageParam: 1,
    refetchOnMount: 'always',
    getPreviousPageParam: () => undefined,
    getNextPageParam: (res) => {
      const nextPage = res?.current ? res?.current + 1 : 1
      const pages = res?.pages
      return nextPage > pages ? undefined : nextPage
    },
  })

  useEffect(() => {
    if (data?.pages[0]?.records) {
      const first = data.pages[0].records[0] || null
      if (first) {
        setActive(first)
        updateStatusToRead(first.id, first?.status, first.isPopup)
        first.status = 0
      }
    }
  }, [data])

  return (
    <React.Fragment>
      <Pheader actived="message" />
      {data && data.pages[0].records.length ? (
        <div className={styles['messages']}>
          <div className={styles['message-list']}>
            {data?.pages?.map((page) => {
              return page?.records.map((item: IGGetAnnouncementRecord) => (
                <div key={item.id} onClick={() => choseMessage(item)}>
                  <div className={item.status ? styles['item-dian'] : ''}></div>
                  <div
                    className={
                      styles[
                        active?.id === item.id
                          ? 'message-active'
                          : 'message-item'
                      ]
                    }
                  >
                    <div className={styles['item-img']}>
                      <Image
                        src="/assets/profile/icon_mail.svg"
                        alt="Refresh"
                        width={24}
                        height={24}
                      />
                    </div>
                    <div className={styles['item-body']}>
                      <div className={styles['item-title']}>{item.title}</div>
                      <div className={styles['item-time']}>
                        &gt;&nbsp;&nbsp;
                        {dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss')}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            })}

            <div className={styles['item-more']}>
              <Button
                variant="ghost"
                disabled={!hasNextPage}
                onClick={() => fetchNextPage()}
              >
                {hasNextPage
                  ? t('settings.home.more')
                  : t('settings.home.noMore')}
              </Button>
            </div>
          </div>
          <div className={styles['message-content']}>
            <div className={styles['message-none-text']}>
              {active?.createTime ? (
                <div className={styles['message-time']}>
                  <span className={styles['message-gt']}> &gt; </span>
                  {dayjs(active?.createTime).format('YYYY-MM-DD HH:mm:ss')}
                </div>
              ) : (
                ''
              )}
              <div className={styles['message-title']}>{active?.title}</div>
              <div
                className={styles['message-text']}
                contentEditable={false}
                dangerouslySetInnerHTML={{ __html: active?.message }}
              ></div>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles['message-no']}>
          <div className={styles['message-none-img']}>
            <div>
              <Image
                width="80"
                height="80"
                src="/assets/profile/Union.svg"
                alt="union"
              />
              <div className={styles['no-data']}>{t('global.noData')}</div>
            </div>
          </div>
        </div>
      )}
    </React.Fragment>
  )
}
export default Page
