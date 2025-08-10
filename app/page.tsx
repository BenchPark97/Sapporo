
export default function Page() {
  const EXT = {
    hotel: {
      name: "삿포로 엑셀 호텔 도큐",
      link: "https://www.agoda.com/ko-kr/sapporo-excel-hotel-tokyu/hotel/sapporo-jp.html?cid=1719676",
      map: "https://maps.google.com/?q=Sapporo+Excel+Hotel+Tokyu",
      image: "https://pix6.agoda.net/hotelImages/146/14670/14670_16041811500041778786.jpg?ca=6&ce=1&s=1024x768",
    },
    tours: {
      bieiWhiteShadow: {
        name: "흰그림자 투어 (비에이/후라노)",
        link: "https://www.whiteshadowtour.co.kr/tour/TourView?code=1683532114",
      },
      otaruShakotan: {
        name: "라쿠투어 (샤코탄 & 오타루)",
        link: "https://smartstore.naver.com/rakutour/products/10149171855",
      },
    },
    eats: {
      crab: {
        name: "카니혼케 (蟹本家) 삿포로역 본점",
        site: "https://www.kani-honke.co.jp/en/location_sapporo.html",
        map: "https://maps.google.com/?q=Kani+Honke+Sapporo+Station+Main+Branch",
        image: "https://www.kani-honke.co.jp/en/images/location_sapporo/kv.jpg",
        tags: ["털게요리", "게 가이세키", "대표적인 게 전문"],
      },
      soupcurry: {
        name: "Suage+ (스아게) 수프카레",
        site: "https://suage.info/",
        map: "https://maps.google.com/?q=Suage+%E3%81%99%E3%81%82%E3%81%92+Sapporo",
        image: "https://suage.info/wp-content/uploads/2020/05/top_01.jpg",
        tags: ["스프카레", "현지인 인기"],
      },
      jingisukan: {
        name: "삿포로 비어 가든 (징키스칸)",
        site: "https://sapporo-bier-garten.jp/",
        map: "https://maps.google.com/?q=Sapporo+Beer+Garden",
        image: "https://sapporo-bier-garten.jp/wp/wp-content/themes/sapporobiergarten/sapporo_bier_garten/assets/images/common/ogp.jpg",
        tags: ["징키스칸", "맥주", "상징적인 명소"],
      },
      kaisendon1: {
        name: "돈부리차야 (Nijo Market)",
        site: "https://donburi.jp/en/",
        map: "https://maps.google.com/?q=Donburi+Chaya+Nijo+Market",
        image: "https://donburi.jp/wp-content/uploads/2020/12/donburi_top-1.jpg",
        tags: ["카이센동", "니조시장"],
      },
      kaisendon2: {
        name: "키타노 구르메테이 (Curb Market)",
        site: "https://www.kitanogurume.co.jp/en/",
        map: "https://maps.google.com/?q=Kitanogurume-tei+Sapporo+Central+Wholesale+Market",
        image: "https://www.kitanogurume.co.jp/wp/wp-content/themes/kitanogurume/img/ogp.jpg",
        tags: ["카이센동", "중앙 도매시장"],
      },
      izakayaEn: {
        name: "이자카야 炭火居酒屋 炎(えん)",
        site: "https://www.hotpepper.jp/strJ000981454/",
        map: "https://maps.google.com/?q=%E7%82%AD%E7%81%AB%E5%B1%85%E9%85%92%E5%B1%8B+%E7%82%8E+%E6%9C%AD%E5%B9%8C",
        image: "https://imgfp.hotp.jp/IMGH/51/41/P062605141/P062605141_480.jpg",
        tags: ["노미호다이", "가성비", "체인"],
      },
    },
  };

  function Pill({ children }: { children: React.ReactNode }) {
    return (
      <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs mr-1">
        {children}
      </span>
    );
  }

  function Card({
    title,
    subtitle,
    image,
    tags,
    map,
    site,
  }: {
    title: string;
    subtitle?: string;
    image?: string;
    tags?: string[];
    map?: string;
    site?: string;
  }) {
    return (
      <div className="group rounded-2xl overflow-hidden border border-slate-200 bg-white/70 shadow-sm hover:shadow-md transition">
        {image && (
          <div className="aspect-video overflow-hidden bg-slate-100">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition"
              onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
            />
          </div>
        )}
        <div className="p-5">
          <h4 className="text-lg font-semibold">{title}</h4>
          {subtitle && <p className="text-sm text-slate-600 mt-1">{subtitle}</p>}
          {tags && (
            <div className="mt-3">
              {tags.map((t, i) => (
                <Pill key={i}>{t}</Pill>
              ))}
            </div>
          )}
          <div className="flex gap-3 mt-4">
            {site && (
              <a
                href={site}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-slate-900 text-white text-sm hover:bg-black"
              >
                공식 사이트
              </a>
            )}
            {map && (
              <a
                href={map}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-white border text-sm hover:bg-slate-50"
              >
                Google 지도
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  function DayCard({
    day,
    title,
    bullets,
  }: {
    day: string;
    title: string;
    bullets: Array<{ time?: string; text: string; link?: string }>;
  }) {
    return (
      <div className="rounded-2xl bg-white/70 backdrop-blur shadow-md p-6 border border-slate-200">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="text-sky-600 font-semibold tracking-wide">{day}</span>
          <h3 className="text-xl md:text-2xl font-bold">{title}</h3>
        </div>
        <ul className="space-y-3">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-3 items-start">
              {b.time && (
                <div className="shrink-0 w-16 text-sm text-slate-500 font-medium mt-0.5">
                  {b.time}
                </div>
              )}
              <div className="text-slate-800/90 leading-relaxed">
                {b.text}
                {b.link && (
                  <a
                    href={b.link}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-2 inline-flex items-center gap-1 text-sky-700 hover:text-sky-900 underline underline-offset-4"
                  >
                    자세히 보기 ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{title}</h2>
        {children}
      </section>
    );
  }

  return (
    <main className="min-h-dvh bg-gradient-to-b from-sky-50 to-white text-slate-900">
      <header className="relative isolate overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border text-sky-700 text-xs font-semibold">
                Sapporo · 3박4일 · 커스텀 일정
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight">
                삿포로 3박4일 완벽 가이드
              </h1>
              <p className="mt-4 text-slate-600">
                숙소부터 투어, <span className="font-semibold">털게·스프카레·징키스칸·카이센동</span>
                까지! 가장 유명한 맛집과 투어만 모아서 만들었어요.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={EXT.hotel.link}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-2xl bg-sky-600 text-white text-sm font-medium hover:bg-sky-700"
                >
                  숙소 보기 (Agoda)
                </a>
                <a
                  href={EXT.hotel.map}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-2xl bg-white border text-sm font-medium hover:bg-slate-50"
                >
                  호텔 지도
                </a>
              </div>
            </div>
            <div className="rounded-3xl border bg-white shadow-md overflow-hidden">
              <img
                src={EXT.hotel.image}
                alt="Sapporo Excel Hotel Tokyu"
                className="w-full h-full object-cover"
                onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
              />
            </div>
          </div>
        </div>
      </header>

      <Section title="추천 일정 (3박4일)">
        <div className="grid md:grid-cols-2 gap-6">
          <DayCard
            day="DAY 1"
            title="삿포로 도착 · 스스키노 야경 · 스프카레"
            bullets={[
              { text: "치토세 공항 ▶ 삿포로 시내 이동 (JR 쾌속 에어포트)" },
              { time: "체크인", text: `호텔 체크인 – ${EXT.hotel.name}`, link: EXT.hotel.link },
              { time: "저녁", text: `수프카레 맛집: ${EXT.eats.soupcurry.name}`, link: EXT.eats.soupcurry.site },
              { time: "밤", text: "스스키노 산책 · 라멘요코초", link: "https://maps.google.com/?q=Susukino+Ramen+Alley" },
            ]}
          />

          <DayCard
            day="DAY 2"
            title="비에이·후라노(흰그림자 투어) · 카이센동"
            bullets={[
              { time: "오전~오후", text: `${EXT.tours.bieiWhiteShadow.name} 참가 (청의 연못, 패치워크길 등)`, link: EXT.tours.bieiWhiteShadow.link },
              { time: "저녁", text: `니조시장 근처 카이센동: ${EXT.eats.kaisendon1.name}`, link: EXT.eats.kaisendon1.site },
            ]}
          />

          <DayCard
            day="DAY 3"
            title="샤코탄 블루 · 오타루 운하(라쿠투어) · 이자카야 엔 노미호다이"
            bullets={[
              { time: "주간", text: `${EXT.tours.otaruShakotan.name} 참가`, link: EXT.tours.otaruShakotan.link },
              { time: "저녁", text: `이자카야 EN(炎) 노미호다이 – 예약 추천`, link: EXT.eats.izakayaEn.site },
            ]}
          />

          <DayCard
            day="DAY 4"
            title="삿포로 비어 가든(징키스칸) · 출국"
            bullets={[
              { time: "오전", text: "오도리 공원·구 홋카이도청 본청사(빨간벽돌) 포토 스팟", link: "https://maps.google.com/?q=Odori+Park+Sapporo" },
              { time: "점심", text: `${EXT.eats.jingisukan.name} (온라인 예약 가능)`, link: EXT.eats.jingisukan.site },
              { time: "이동", text: "삿포로 ▶ 신치토세 공항" },
            ]}
          />
        </div>
      </Section>

      <Section title="핵심 맛집 · 바로가기">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card title={EXT.eats.crab.name} subtitle="대표 게요리 전문 · 예약 추천" image={EXT.eats.crab.image} tags={EXT.eats.crab.tags} map={EXT.eats.crab.map} site={EXT.eats.crab.site} />
          <Card title={EXT.eats.soupcurry.name} subtitle="삿포로 로컬이 사랑한 스프카레" image={EXT.eats.soupcurry.image} tags={EXT.eats.soupcurry.tags} map={EXT.eats.soupcurry.map} site={EXT.eats.soupcurry.site} />
          <Card title={EXT.eats.jingisukan.name} subtitle="레드브릭 양식장에서 즐기는 징키스칸" image={EXT.eats.jingisukan.image} tags={EXT.eats.jingisukan.tags} map={EXT.eats.jingisukan.map} site={EXT.eats.jingisukan.site} />
          <Card title={EXT.eats.kaisendon1.name} subtitle="니조시장 인기 카이센동" image={EXT.eats.kaisendon1.image} tags={EXT.eats.kaisendon1.tags} map={EXT.eats.kaisendon1.map} site={EXT.eats.kaisendon1.site} />
          <Card title={EXT.eats.kaisendon2.name} subtitle="중앙도매시장 큐브마켓 내 레스토랑" image={EXT.eats.kaisendon2.image} tags={EXT.eats.kaisendon2.tags} map={EXT.eats.kaisendon2.map} site={EXT.eats.kaisendon2.site} />
          <Card title={EXT.eats.izakayaEn.name} subtitle="노미호다이(飲み放題) 옵션 인기" image={EXT.eats.izakayaEn.image} tags={EXT.eats.izakayaEn.tags} map={EXT.eats.izakayaEn.map} site={EXT.eats.izakayaEn.site} />
        </div>
      </Section>

      <Section title="투어 · 이동">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border bg-white/70 p-6">
            <h4 className="text-lg font-semibold">투어 예약 링크</h4>
            <ul className="mt-3 space-y-2 list-disc list-inside text-slate-700">
              <li>
                <a href={EXT.tours.bieiWhiteShadow.link} target="_blank" rel="noreferrer" className="text-sky-700 hover:text-sky-900 underline underline-offset-4">
                  {EXT.tours.bieiWhiteShadow.name}
                </a>
              </li>
              <li>
                <a href={EXT.tours.otaruShakotan.link} target="_blank" rel="noreferrer" className="text-sky-700 hover:text-sky-900 underline underline-offset-4">
                  {EXT.tours.otaruShakotan.name}
                </a>
              </li>
            </ul>
            <div className="mt-4 text-sm text-slate-500">픽업/집합 장소는 각 예약 페이지의 안내를 확인하세요.</div>
          </div>
          <div className="rounded-2xl border bg-white/70 p-6">
            <h4 className="text-lg font-semibold">교통 팁</h4>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li>JR 쾌속 에어포트: 신치토세공항 ↔ 삿포로역 약 37~40분</li>
              <li>스스키노 이동은 지하철 난보쿠/도호/도자이선 환승 활용</li>
              <li>눈/비 예보 시 여유 있는 이동시간 확보</li>
            </ul>
          </div>
        </div>
      </Section>

      <footer className="border-t bg-white/70">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} Sapporo Trip · Built for <span className="font-semibold">paks_h</span>
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com/paks_h"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs hover:bg-black"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm9 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
              </svg>
              @paks_h
            </a>
            <a href="https://maps.google.com/?q=Sapporo" target="_blank" rel="noreferrer" className="px-3 py-2 rounded-xl bg-white border text-xs hover:bg-slate-50">
              전체 지도 보기
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
