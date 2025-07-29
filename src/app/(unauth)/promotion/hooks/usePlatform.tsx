export const getGamePlatform = (
  gameIds: number[],
  gamesInfos: any[]
): string => {
  const game = gamesInfos?.find((game) => game.id === 1)
  if (game && game.gameInfos && gameIds.length >= game.gameInfos.length) {
    return ''
  }

  const gameCodes = gameIds.map((gameId) => getGameCodePrefix(gameId, game))
  return gameCodes.filter((code) => code).join('、')
}

const getGameCodePrefix = (gameId: number, game: any): string => {
  if (game && game.gameInfos) {
    const gameInfo = game.gameInfos.find((info) => info.id === gameId)
    if (gameInfo && gameInfo.code) {
      return gameInfo.code.split('_')[0]
    }
  }
  return ''
}
