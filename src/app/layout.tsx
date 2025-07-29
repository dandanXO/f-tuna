import '@/styles/globals.css'
import type { Metadata } from 'next'
// import { Lexend } from 'next/font/google'
import QueryProvider from '@/provider/queryProvider'
import InitApp from './_initApp'
import { withInitSSRData } from '@/hp/controller/init/withInitSSRData'
import { initServerAxios } from './_initApp/initAxios'
import hpAxios from '@/hp/utils/hpAxios'
import { getLocale } from '@/locales'
import ChatwootWidget from '@/components/Chatwoot'
import { Toaster } from 'react-hot-toast'
import Script from 'next/script'

initServerAxios(hpAxios)

// const inter = Poppins({
//   subsets: ['latin'],
//   weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
// })

const SSRInitApp = withInitSSRData(InitApp)
export const metadata: Metadata = {
  title: 'AB77',
  description: 'a best game ever',
}

type Content = {
  [k: string]: string
}

async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const content = await getLocale()
  return (
    <html>
      <head>
        <meta name="color-scheme" content="light only" />
        <meta name="commit_sha" content="<!-- GIT HASH -->" />
        <meta name="commit_date" content="<!-- GIT DATE -->" />
        {/* Google tag (gtag.js)  */}

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />

        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js"
        />
        <Script
          id="ga-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);};
          gtag('js', new Date());`,
          }}
        />
      </head>
      <body>
        <QueryProvider>
          <ChatwootWidget />
          <SSRInitApp content={content as Content}>{children}</SSRInitApp>
          <Toaster />
        </QueryProvider>
      </body>
    </html>
  )
}

export default RootLayout
