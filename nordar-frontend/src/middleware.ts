// import { defineMiddleware } from "astro:middleware";

// export const onRequest = defineMiddleware(async () => {
//   return new Response(
//     `<!DOCTYPE html>
//     <html lang="ru">
//       <head>
//         <meta charset="utf-8">
//         <title>NorDar — Технические работы</title>
//         <meta name="robots" content="noindex">
//       </head>
//       <body style="font-family:sans-serif;text-align:center;padding-top:100px;background:#e2d5c0;color:#51300E">
//         <h1>Технические работы</h1>
//         <p>Сайт временно недоступен.</p>
//       </body>
//     </html>
//     `,
//     {
//       status: 503,
//       headers: {
//         "Content-Type": "text/html",
//       },
//     }
//   );
// });