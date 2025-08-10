export const metadata = {
  title: "Sapporo 3박4일 완벽 가이드 | paks_h",
  description: "숙소·투어·맛집·지도를 한 번에! 삿포로 3박4일 일정 페이지",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;600;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="/app/globals.css" />
        {children}
      </body>
    </html>
  );
}
