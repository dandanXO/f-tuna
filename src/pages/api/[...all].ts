import https from 'https'
import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { url } = req

  if (!url) {
    return res.status(400).json({ error: 'Missing URL parameter' })
  }
  const decodedUrl = 'https://live.bbapcall.com' + url?.replace('/api', '')

  const options = {
    rejectUnauthorized: false,
  }

  https
    .get(decodedUrl, options, (streamResponse) => {
      if (streamResponse.statusCode === 404) {
        return res.status(404).json({ error: 'Resource not found' })
      } else if (streamResponse.statusCode! >= 400) {
        return res
          .status(streamResponse.statusCode!)
          .json({ error: 'An error occurred' })
      }

      res.writeHead(streamResponse.statusCode || 200, streamResponse.headers)
      streamResponse.pipe(res).on('error', (err) => {
        console.error('Stream Error:', err)
        res.status(500).end()
      })
    })
    .on('error', (err) => {
      console.error('Request Error:', err)
      res.status(500).end()
    })
}
