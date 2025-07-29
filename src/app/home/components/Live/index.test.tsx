import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { LocaleProvider } from '@/hp/component/Locale'
import { LiveMatchData } from '@/hp/service/live/type'
import LiveVideo from './index'
import langT from '@/locales/zh-CN'

const mockLiveMatchData: LiveMatchData = {
  liveMatch: [
    {
      awayTeam: {
        teamId: '1',
        teamName: 'Team A',
        teamPicUrl: 'http://example.com/teamA.jpg',
      },
      homeTeam: {
        teamId: '2',
        teamName: 'Team B',
        teamPicUrl: 'http://example.com/teamB.jpg',
      },
      leagueId: '123',
      leagueLevel: 1,
      leagueName: 'League 1',
      leaguePicUrl: 'http://example.com/league1.jpg',
      matchBeginTime: '2022-01-01T00:00:00Z',
      matchId: 'match1',
      sportCode: '001',
      sportName: 'Sport 1',
    },
  ],
  notStartedMatch: [
    {
      awayTeam: {
        teamId: '3',
        teamName: 'Team C',
        teamPicUrl: 'http://example.com/teamC.jpg',
      },
      homeTeam: {
        teamId: '4',
        teamName: 'Team D',
        teamPicUrl: 'http://example.com/teamD.jpg',
      },
      leagueId: '456',
      leagueLevel: 2,
      leagueName: 'League 2',
      leaguePicUrl: 'http://example.com/league2.jpg',
      matchId: 'match2',
      matchUrl: 'http://example.com/match2',
      sportCode: '002',
      sportName: 'Sport 2',
    },
  ],
}

const mockLiveMatchData2: LiveMatchData = {
  liveMatch: [],
  notStartedMatch: [],
}

describe('LiveVideo', () => {
  it('renders live video when there are live matches', () => {
    render(
      <LocaleProvider lang={langT}>
        <LiveVideo liveMatch={mockLiveMatchData} />
      </LocaleProvider>
    )
    const liveMatchElement = screen.getByText('- 即将开赛 -')
    expect(liveMatchElement).toBeInTheDocument()
    expect(screen.getByText('未开赛')).toBeInTheDocument()
  })

  it('需要显示未开始比赛', () => {
    render(
      <LocaleProvider lang={langT}>
        <LiveVideo liveMatch={mockLiveMatchData} />
      </LocaleProvider>
    )
    const liveMatchElement = screen.getByText('- 即将开赛 -')
    expect(liveMatchElement).toBeInTheDocument()
    expect(screen.getByText('未开赛')).toBeInTheDocument()
    expect(screen.getByText('Team D VS Team C')).toBeInTheDocument()
  })

  it('shoulde render empty text', () => {
    render(
      <LocaleProvider lang={langT}>
        <LiveVideo liveMatch={mockLiveMatchData2} />
      </LocaleProvider>
    )
    expect(screen.getByText('- 即将开赛 -')).toBeInTheDocument()
  })
})
