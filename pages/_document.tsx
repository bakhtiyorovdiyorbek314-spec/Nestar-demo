import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="title" content="index,follow" />
        <meta name="robots" content="index,follow" />
        <link rel="icon" type="image/svg+xml" href="/img/logo/favicon.svg" />

        {/**SEO */}
        <meta
          name="keyword"
          content={"nestar, nestar.uz, devex mern, mern nestjs fullsatck"}
        />

        <meta
          name="description"
          content={
            "Buy and sell properties anywhere in South Korea .|" +
            "Покупайте и продавайте недвижимость в любой точке Южной Кореи. |" +
            "대한민국 어디서나 부동산을 사고팔아 보세요"
          }
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
