// https://app.apifox.com/link/project/3258047/apis/api-163664359

export enum LiveAPIEndpoint {
  getLive = '/client/cooperate/direct/liveMatch',
  getEvent = '/client/cooperate/direct/recommendMatch',
}

export interface LiveMatchResponse {
  /**
   * 直播中赛事
   */
  liveMatch: LiveMatch[]
  /**
   * 未开始赛事
   */
  notStartedMatch: NotStartedMatch[]
}

export interface LiveMatch {
  /**
   * 客队信息
   */
  awayTeam: LiveMatchAwayTeam
  /**
   * 主队信息
   */
  homeTeam: LiveMatchHomeTeam
  /**
   * 联赛id
   */
  leagueId: string
  /**
   * 联赛等级
   */
  leagueLevel: number
  /**
   * 联赛名
   */
  leagueName: string
  /**
   * 联赛图标
   */
  leaguePicUrl: string
  /**
   * 赛事动画地址
   */
  matchAnimationUrl?: string
  /**
   * 赛事开始时间
   */
  matchBeginTime: string
  /**
   * 赛事id
   */
  matchId: string
  /**
   * 赛事地址
   */
  matchVideo: {
    flvSD: string
    m3u8SD: string
    web: string
  }
  /**
   * 赛事直播地址
   */
  matchVideoUrl?: string
  /**
   * 体育code
   */
  sportCode: string
  /**
   * 体育名
   */
  sportName: string
}

/**
 * 客队信息
 */
export interface LiveMatchAwayTeam {
  teamId: string
  teamName: string
  teamPicUrl: string
}

/**
 * 主队信息
 */
export interface LiveMatchHomeTeam {
  /**
   * 队伍id
   */
  teamId: string
  /**
   * 队伍名
   */
  teamName: string
  /**
   * 队伍图标
   */
  teamPicUrl: string
}

export interface NotStartedMatch {
  awayTeam: NotStartedMatchAwayTeam
  homeTeam: NotStartedMatchHomeTeam
  leagueId: string
  leagueLevel: number
  leagueName: string
  leaguePicUrl: string
  matchAnimationUrl?: string
  matchBeginTime?: string
  matchId: string
  matchUrl: string
  sportCode: string
  sportName: string
}

export interface NotStartedMatchAwayTeam {
  teamId: string
  teamName: string
  teamPicUrl: string
}

export interface NotStartedMatchHomeTeam {
  teamId: string
  teamName: string
  teamPicUrl: string
}

export interface EventRecommendResponse {
  matchId: string
  leagueId: string
  leagueName: string
  leagueLevel: number
  leaguePicUrl: string
  sportCode: string
  sportName: string
  homeTeam: {
    teamId: string
    teamName: string
    teamPicUrl: string
  }
  awayTeam: {
    teamId: string
    teamName: string
    teamPicUrl: string
  }
  matchAnimationUrl: string
  matchVideoUrl: string
  matchBeginTime: string
}
