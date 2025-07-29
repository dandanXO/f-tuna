import isUndefined from 'lodash-es/isUndefined'
import isEmpty from 'lodash-es/isEmpty'
import dayjs from 'dayjs'
import { IOrder } from '@/hp/service/order/types'
import Decimal from 'decimal.js'

import Cookies from 'js-cookie'
export enum GameIds {
  Sports = 1, // 体育
  Casino = 2, // 真人
  Chess = 3, // 棋牌
  Slot = 4, // 电子
  Lottery = 5, // 彩票
  ESports = 6, // 电竞
  Fishing = 7, // 捕鱼
  Cockfighting = 8, // 斗鸡
}

interface DetailListItem {
  betResult: number
  sportName: string
  playOptionName: string
  roundNo: string
}

interface TransactionData {
  id: string
  userId: number
  gameId: number
  transactionId: string
  transactionTime: number
  gameType: GameIds
  currency: number
  betAmount: number
  validBetAmount: number
  settlementAmount: number
  settlementProfit: number
  expectWinAmount: number
  cashoutStake: number
  cashoutReturn: number
  ticketStatus: number
  detailList: DetailListItem[]
}

const betMaps = (t: (k: string) => string) => [
  {
    key: 'sportName',
    label: [
      {
        // title: '子游戏',
        title: t('betting.subGame'),
        types: [
          GameIds.Casino,
          GameIds.Chess,
          GameIds.Lottery,
          GameIds.Fishing,
          GameIds.Slot,
          GameIds.Cockfighting,
        ],
      },
    ],
  },
  {
    key: 'leagueName',
    label: [
      {
        // title: '桌号',
        title: t('betting.tableNumber'),
        types: [GameIds.Casino],
      },
    ],
  },
  {
    key: 'roundNo',
    label: [
      {
        // title: '局号',
        title: t('betting.bureauNumber'),
        types: [GameIds.Casino, GameIds.Fishing, GameIds.Slot],
      },
      {
        // title: '房间号',
        title: t('betting.roomNumber'),
        types: [GameIds.Chess],
      },
      {
        // title: '期号',
        title: t('betting.issue'),
        types: [GameIds.Lottery],
      },
    ],
  },
  {
    key: 'matchName',
    label: [
      {
        // title: '场次',
        title: t('betting.section'),
        types: [GameIds.Casino],
      },
      {
        // title: '赛事名',
        title: t('betting.raceName'),
        types: [GameIds.Cockfighting],
      },
    ],
  },
  {
    key: 'playName',
    label: [
      {
        // title: '桌号',
        title: t('betting.tableNumber'),
        types: [GameIds.Chess],
      },
    ],
  },
  {
    key: 'playOptionName',
    label: [
      {
        // title: '投注明细',
        title: t('betting.betrayal'),
        types: [GameIds.Casino],
      },
      {
        // title: '选项',
        title: t('betting.option'),
        types: [GameIds.Cockfighting],
      },
      {
        // title: '座位号',
        title: t('betting.seatNumber'),
        types: [GameIds.Chess],
      },
    ],
  },
  {
    key: 'oddsValue',
    label: [
      {
        // title: '倍率',
        title: t('betting.magnification'),
        types: [GameIds.Fishing],
      },
      {
        // title: '赔率',
        title: t('betting.odds'),
        types: [GameIds.Lottery],
      },
    ],
  },
  {
    key: 'comboType',
    label: [
      {
        // title: '倍数',
        title: t('betting.multiple'),
        types: [GameIds.Lottery],
      },
    ],
  },
]

function oddsValueFilter(oddsValue?: string) {
  if (oddsValue === undefined) {
    return
  }

  const numberValue = new Decimal(oddsValue)

  if (numberValue.isNaN()) {
    return oddsValue
  } else {
    // 截断到两位小数
    const truncated = numberValue.times(new Decimal(100)).floor()

    // 格式化为两位小数
    return truncated.dividedBy(new Decimal(100)).toFixed(2)
  }
}

export const generateBetContent = (
  record: IOrder,
  t: (k: string) => string
) => {
  record.detailList = record.detailList ?? []
  // 彩票comboType字段特殊处理
  if (
    record?.gameType === GameIds.Lottery &&
    !isUndefined(record['comboType'])
  ) {
    record.detailList = record.detailList.map((item) => {
      return { ...item, comboType: record['comboType'] }
    })
  }
  const result = record?.detailList.map((item) => {
    const contents = []
    // 电竞和体育
    if (
      record?.gameType === GameIds.Sports ||
      record?.gameType === GameIds.ESports
    ) {
      // 冠军特殊处理
      if (record?.matchType === 7) {
        contents.push(
          ...[
            {
              content: item.sportName,
            },
            {
              key: 'playOptionNameAndOddsValue',
              // title: '投注明细 | 赔率',
              content:
                item.playOptionName +
                ' @ ' +
                oddsValueFilter(item['oddsValue']),
            },
            {
              // title: '盘口',
              content: isEmpty(item['marketType'])
                ? ''
                : `[${item['marketType']}]`,
            },
            {
              // title: '联赛',
              content: item['leagueName'],
            },
          ]
        )
      } // 串关特殊处理
      else if (record?.matchType === 2) {
        contents.push(
          ...[
            {
              key: 'comboType',
              title: '串关类型',
              content:
                isEmpty(record?.comboType) || isUndefined(record?.comboType)
                  ? t('betting.collusion')
                  : record.comboType,
            },
            {
              key: 'playOptionNameAndOddsValue',
              // title: '投注明细 | 赔率',
              content:
                item.playOptionName +
                ' @ ' +
                oddsValueFilter(item['oddsValue']),
            },
            {
              // title: '盘口',
              content: isEmpty(item['marketType'])
                ? ''
                : `[${item['marketType']}]`,
            },
            {
              // title: '比赛开始时间',
              content: item.matchTime
                ? dayjs(item.matchTime).format('YYYY-MM-DD HH:mm:ss')
                : '',
            },
            {
              key: 'teamvs',
              // title: '比赛队伍',
              content: item.teamA + ' vs ' + item.teamB,
            },
            {
              // title: '联赛',
              content: item['leagueName'],
            },
          ]
        )
      } else {
        contents.push(
          ...[
            {
              content: item.sportName,
            },
            {
              key: 'playOptionNameAndOddsValue',
              // title: '投注明细 | 赔率',
              content:
                item.playOptionName +
                ' @ ' +
                oddsValueFilter(item['oddsValue']),
            },
            {
              // title: '盘口',
              content: isEmpty(item['marketType'])
                ? ''
                : `[${item['marketType']}]`,
            },
            {
              // title: '比赛开始时间',
              content: item.matchTime
                ? dayjs(item.matchTime).format('YYYY-MM-DD HH:mm:ss')
                : '',
            },
            {
              key: 'teamvs',
              // title: '比赛队伍',
              content:
                item.teamA === 'NULL' || item.teamA === 'NULL'
                  ? ''
                  : item.teamA + ' vs ' + item.teamB,
            },
            {
              // title: '联赛',
              content: item['leagueName'],
            },
          ]
        )
      }
    } else if (record?.gameType === GameIds.Casino) {
      const titleLeagueName = isUndefined(item.leagueName)
        ? ''
        : t('betting.tableNumber')
      const titleMatchName = isUndefined(item.matchName)
        ? ''
        : t('betting.section')
      // 如果titleLeagueName和titleMatchName都有值，那么连接符为+，否则为空
      const seprator = titleLeagueName && titleMatchName ? ' | ' : ''

      // const titleLeagueNameAndMatchName = titleLeagueName + seprator + titleMatchName

      const contentLeagueName = isUndefined(item.leagueName)
        ? ''
        : item.leagueName
      const contentMatchName = isUndefined(item.matchName) ? '' : item.matchName
      // 如果contentLeagueName和contentMatchName都有值，那么连接符为+，否则为空
      const contentSeprator = contentLeagueName && contentMatchName ? ' | ' : ''

      // const contentLeagueNameAndMatchName = contentLeagueName + contentSeprator + contentMatchName
      // 真人
      contents.push(
        ...[
          {
            content: item.sportName,
          },
          {
            // title: '局号',
            title: t('betting.bureauNumber'),
            content: item.roundNo,
          },
          {
            title: titleLeagueName,
            content: contentLeagueName,
          },
          {
            title: titleMatchName,
            content: contentMatchName,
          },
          {
            // title: '投注明细',
            title: t('betting.betrayal'),
            content: item.playOptionName,
          },
        ]
      )
    } else if (record?.gameType === GameIds.Chess) {
      // 棋牌
      contents.push(
        ...[
          {
            content: item.sportName,
          },
          {
            // title: '房间号',
            title: t('betting.roomNumber'),
            content: item.matchName,
          },
          // 桌号
          {
            title: t('betting.tableNumber'),
            content: item.playName,
          },
          {
            // title: '座位号',
            title: t('betting.seatNumber'),
            content: item.playOptionName,
          },
          {
            // title: '局号',
            title: t('betting.bureauNumber'),
            content: item.roundNo,
          },
        ]
      )
    } else if (record?.gameType === GameIds.Lottery) {
      // 彩票
      if (record.comboType) {
        contents.push(
          ...[
            {
              content: item.sportName,
            },
            {
              // title: '倍数 | 赔率',
              title: isUndefined(item['oddsValue'])
                ? `${t('betting.multiple')}`
                : `${t('betting.multiple')} | ${t('betting.odds')}`,
              content: isUndefined(item['oddsValue'])
                ? record.comboType
                : record.comboType + ' @ ' + oddsValueFilter(item['oddsValue']),
            },
            {
              // title: '期号',
              title: t('betting.issue'),
              content: item.roundNo,
            },
          ]
        )
      } else {
        contents.push(
          ...[
            {
              content: item.sportName,
            },
            {
              // title: '期号',
              title: t('betting.issue'),
              content: item.roundNo,
            },
          ]
        )
      }
    } else if (record?.gameType === GameIds.Slot) {
      // 电子
      contents.push(
        ...[
          {
            content: item.sportName,
          },
          {
            // title: '局号',
            title: t('betting.bureauNumber'),
            content: item.roundNo,
          },
        ]
      )
    } else if (record?.gameType === GameIds.Fishing) {
      // 捕鱼
      contents.push(
        ...[
          {
            content: item.sportName,
          },
          {
            // title: '赔率',
            title: t('betting.odds'),
            content: oddsValueFilter(item['oddsValue']),
          },
          {
            // title: '局号',
            title: t('betting.bureauNumber'),
            content: item.roundNo,
          },
        ]
      )
    } else if (record?.gameType === GameIds.Cockfighting) {
      // 斗鸡
      contents.push(
        ...[
          {
            content: item.sportName,
          },
          {
            // title: '赛事名',
            title: t('betting.raceName'),
            content: item.matchName,
          },
          {
            // title: '选项',
            title: t('betting.option'),
            content: item['playOptionName'],
          },
        ]
      )
    } else {
      betMaps(t).map(({ key, label }) => {
        if (!isUndefined(item[key])) {
          const title = label.find(({ types }) =>
            types.includes(record.gameType as GameIds)
          )?.title
          title &&
            contents.push({
              title,
              content: item[key],
            })
        }
      })
    }
    return contents
      .filter((item) => !isUndefined(item.content) && !isEmpty(item.content))
      .reduce((unique, item) => {
        return unique.some((uItem) => uItem.content === item.content)
          ? unique
          : [...unique, item]
      }, [])
  })
  return result
}

export enum TicketStatus {
  NoSettlement = 0, // 未结算
  Cancel = 1, // 取消
  Settlement = 2, // 已结算
}

export enum SportResultsTypes {
  NoResults = 0, // 无结果
  Tie = 1, // 和
  Lose = 2, // 输
  Win = 3, // 赢
  HalfWin = 4, // 赢半
  HalfLose = 5, // 输半
  Cancel = 6, // 取消
  EarlySettlement = 7, // 提前结算
}

export const getOrder = (order: IOrder, gameIMGURL: string) => {
  const lang = Cookies.get('lang') === 'zh-CN' ? 'CMN' : 'VN'
  if (order?.ticketStatus === TicketStatus.NoSettlement) {
    return {
      status: 'pending',
      badge: `/assets/order/order_pending${lang === 'VN' ? '_vn' : ''}.svg`,
      moneyLeft: '/assets/order/icon_account.svg',
      moneyRight: gameIMGURL,
      arrow: '/assets/order/icon_arrow_right_black.svg',
    }
  } else if (order?.ticketStatus === TicketStatus.Cancel) {
    return {
      status: 'failed',
      badge: `/assets/order/order_failed${lang === 'VN' ? '_vn' : ''}.svg`,
      moneyLeft: '/assets/order/icon_wallet.svg',
      moneyRight: gameIMGURL,
      arrow: '/assets/order/icon_arrow_left_grey.svg',
    }
  } else {
    if (order?.betResult === SportResultsTypes.NoResults) {
      return {
        status: 'pending',
        badge: `/assets/order/order_pending${lang === 'VN' ? '_vn' : ''}.svg`,
        moneyLeft: '/assets/order/icon_account.svg',
        moneyRight: gameIMGURL,
        arrow: '/assets/order/icon_arrow_right_black.svg',
      }
    } else if (order?.betResult === SportResultsTypes.Tie) {
      return {
        status: 'draw',
        badge: `/assets/order/order_tie${lang === 'VN' ? '_vn' : ''}.svg`,
        moneyLeft: '/assets/order/icon_account.svg',
        moneyRight: gameIMGURL,
        arrow: '/assets/order/icon_arrow_right_black.svg',
      }
    } else if (order?.betResult === SportResultsTypes.Win) {
      return {
        status: 'win',
        badge: `/assets/order/order_win${lang === 'VN' ? '_vn' : ''}.svg`,
        moneyLeft: '/assets/order/icon_wallet.svg',
        moneyRight: gameIMGURL,
        arrow: '/assets/order/icon_arrow_left_brown.svg',
      }
    } else if (order?.betResult === SportResultsTypes.HalfWin) {
      return {
        status: 'win',
        badge: `/assets/order/order_half_win${lang === 'VN' ? '_vn' : ''}.svg`,
        moneyLeft: '/assets/order/icon_wallet.svg',
        moneyRight: gameIMGURL,
        arrow: '/assets/order/icon_arrow_left_brown.svg',
      }
    } else if (order?.betResult === SportResultsTypes.Lose) {
      return {
        status: 'lose',
        badge: `/assets/order/order_lose${lang === 'VN' ? '_vn' : ''}.svg`,
        moneyLeft: '/assets/order/icon_wallet.svg',
        moneyRight: gameIMGURL,
        arrow: '/assets/order/icon_arrow_right_red.svg',
      }
    } else if (order?.betResult === SportResultsTypes.HalfLose) {
      return {
        status: 'lose',
        badge: `/assets/order/order_half_lose${lang === 'VN' ? '_vn' : ''}.svg`,
        moneyLeft: '/assets/order/icon_wallet.svg',
        moneyRight: gameIMGURL,
        arrow: '/assets/order/icon_arrow_right_red.svg',
      }
    } else if (order?.betResult === SportResultsTypes.Cancel) {
      return {
        status: 'failed',
        badge: `/assets/order/order_failed${lang === 'VN' ? '_vn' : ''}.svg`,
        moneyLeft: '/assets/order/icon_wallet.svg',
        moneyRight: gameIMGURL,
        arrow: '/assets/order/icon_arrow_left_grey.svg',
      }
    } else if (order?.betResult === SportResultsTypes.EarlySettlement) {
      if (order?.settlementProfit ?? 0 < 0) {
        return {
          isEarlySettlement: true,
          status: 'lose',
          badge: `/assets/order/order_lose${lang === 'VN' ? '_vn' : ''}.svg`,
          moneyLeft: '/assets/order/icon_wallet.svg',
          moneyRight: gameIMGURL,
          arrow: '/assets/order/icon_arrow_right_red.svg',
        }
      } else if (order?.settlementProfit ?? 0 > 0) {
        return {
          isEarlySettlement: true,
          status: 'win',
          badge: `/assets/order/order_win${lang === 'VN' ? '_vn' : ''}.svg`,
          moneyLeft: '/assets/order/icon_wallet.svg',
          moneyRight: gameIMGURL,
          arrow: '/assets/order/icon_arrow_left_brown.svg',
        }
      } else {
        return {
          isEarlySettlement: true,
          status: 'lose',
          badge: `/assets/order/order_lose${lang === 'VN' ? '_vn' : ''}.svg`,
          moneyLeft: '/assets/order/icon_wallet.svg',
          moneyRight: gameIMGURL,
          arrow: '/assets/order/icon_arrow_right_red.svg',
        }
      }
    } else {
      return {
        status: 'pending',
        badge: '',
        moneyLeft: `/assets/order/icon_account${lang === 'VN' ? '_vn' : ''}.svg`,
        moneyRight: gameIMGURL,
        arrow: '/assets/order/icon_arrow_right_black.svg',
      }
    }
  }
}
