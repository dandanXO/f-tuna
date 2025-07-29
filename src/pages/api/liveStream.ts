import https from 'https'
import Cors from 'cors'
import { NextApiRequest, NextApiResponse } from 'next'

// Initializing the cors middleware
// You can read more about the available options here: https://github.com/expressjs/cors#configuration-options
const cors = Cors({
  methods: ['POST', 'GET', 'HEAD'],
  origin: '*',
})
export const config = {
  api: {
    externalResolver: true,
  },
}

function runMiddleware(
  req: NextApiRequest,
  res: NextApiResponse,
  fn: Function
) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result)
      }

      return resolve(result)
    })
  })
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { url } = req.query

  // 参考https://github.com/vercel/next.js/tree/canary/examples/api-routes-cors
  await runMiddleware(req, res, cors)

  if (!url) {
    return res.status(400).json({ error: 'Missing URL parameter' })
  }

  const decodedUrl = decodeURIComponent(url as string)
  const options = {
    headers: {
      Accept: '*/*',
    },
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
