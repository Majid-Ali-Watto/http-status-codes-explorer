// pages/_document.js
import Document, { Html, Head, Main, NextScript } from 'next/document';

// Runs before first paint so a dark-theme visitor never sees a white flash.
const THEME_SCRIPT = `var t;try{t=localStorage.getItem('theme')}catch(e){}
if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')`;

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en" suppressHydrationWarning>
        <Head>
          <meta name="google-site-verification" content="7fuQzUlrmv1KCo50jYkC4ePEGz17z9zIaeza4ZLHl_E" />
          <link rel="icon" href="/http-icon.png" />
          <link rel="apple-touch-icon" href="/icon-maskable.png" />
          <link rel="manifest" href="/manifest.webmanifest" />
          <meta name="theme-color" content="#0f172a" />
        </Head>

        <body>
          <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
