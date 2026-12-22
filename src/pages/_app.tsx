import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Fira_Code, Inter } from "next/font/google";
import { SpeedInsights } from '@vercel/speed-insights/next';

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const firaCode = Fira_Code({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${inter.variable} ${firaCode.variable} font-sans flex min-h-dvh flex-col`}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <SpeedInsights />
      <Component {...pageProps} />
    </div>
  );
}
