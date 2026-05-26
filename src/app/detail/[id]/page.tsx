import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";

interface InfoItem {
  id: string;
  title: string;
  category: "행사" | "혜택";
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  link: string;
}

// 1. Next.js가 정적 배포(Static Export)할 때 각 페이지를 미리 빌드할 수 있도록 ID 목록을 생성합니다.
export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), "public/data/local-info.json");
  const fileData = fs.readFileSync(filePath, "utf8");
  const items: InfoItem[] = JSON.parse(fileData);

  return items.map((item) => ({
    id: item.id,
  }));
}

// 2. 상세 페이지 메인 컴포넌트
export default async function DetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Next.js 15/16 규격에 맞게 params를 await로 풀어냅니다.
  const resolvedParams = await params;
  const { id } = resolvedParams;

  // JSON 파일에서 데이터 불러오기
  const filePath = path.join(process.cwd(), "public/data/local-info.json");
  const fileData = fs.readFileSync(filePath, "utf8");
  const items: InfoItem[] = JSON.parse(fileData);

  const item = items.find((x) => x.id === id);

  // 일치하는 항목이 없으면 404 페이지로 보냅니다.
  if (!item) {
    notFound();
  }

  const isEvent = item.category === "행사";

  return (
    <div className="flex flex-col min-h-screen bg-amber-50/20 text-zinc-800 antialiased font-sans">
      {/* 상단 네비게이션 헤더 */}
      <nav className="bg-white border-b border-amber-100/60 sticky top-0 z-10 py-4 px-6 shadow-xs">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-zinc-500 hover:text-amber-600 font-semibold text-sm transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            목록으로 돌아가기
          </Link>
          <div className="text-xs font-semibold text-zinc-400">
            성남시 생활정보 상세
          </div>
        </div>
      </nav>

      {/* 본문 상세 페이지 카드 레이아웃 */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8 md:py-12">
        <article className="bg-white rounded-3xl border border-amber-100/50 shadow-md p-6 md:p-10 space-y-8">
          
          {/* 1. 카테고리 태그 및 ID */}
          <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
            <span
              className={`inline-block text-xs font-bold px-3 py-1.5 rounded-lg ${
                isEvent
                  ? "bg-orange-100 text-orange-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              📌 {item.category} 안내
            </span>
            <span className="text-xs text-zinc-400 font-mono">
              정보 번호: {item.id}
            </span>
          </div>

          {/* 2. 대제목 */}
          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-extrabold text-zinc-950 tracking-tight leading-tight">
              {item.title}
            </h1>
          </div>

          {/* 3. 주요 정보 박스 (요약 요소를 박스 형태로 가독성 좋게 제공) */}
          <div className="bg-stone-50 rounded-2xl p-5 border border-zinc-100 space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-lg shrink-0 mt-0.5">📅</span>
              <div>
                <p className="text-xs text-zinc-400 font-semibold">신청/진행 기간</p>
                <p className="text-sm font-medium text-zinc-800 mt-0.5">
                  {item.startDate} ~ {item.endDate}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-zinc-100 pt-3">
              <span className="text-lg shrink-0 mt-0.5">📍</span>
              <div>
                <p className="text-xs text-zinc-400 font-semibold">위치/장소</p>
                <p className="text-sm font-medium text-zinc-800 mt-0.5">
                  {item.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-zinc-100 pt-3">
              <span className="text-lg shrink-0 mt-0.5">👥</span>
              <div>
                <p className="text-xs text-zinc-400 font-semibold">신청/참여 대상</p>
                <p className="text-sm font-medium text-zinc-800 mt-0.5">
                  {item.target}
                </p>
              </div>
            </div>
          </div>

          {/* 4. 상세 내용 전문 */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-zinc-950 flex items-center gap-2">
              <span
                className={`w-1.5 h-5 rounded-full ${
                  isEvent ? "bg-orange-500" : "bg-emerald-500"
                }`}
              ></span>
              상세 소개 내용
            </h2>
            <p className="text-zinc-700 text-sm md:text-base leading-relaxed whitespace-pre-line font-normal">
              {item.summary}
            </p>
          </div>

          {/* 5. 하단 버튼 영역 */}
          <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center gap-3">
            <a
              href={item.link}
              className={`flex items-center justify-center gap-2 w-full sm:flex-1 text-white font-bold py-3.5 px-6 rounded-2xl text-sm transition-colors shadow-sm cursor-pointer ${
                isEvent
                  ? "bg-orange-600 hover:bg-orange-700"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              자세히 보기 (원본 공고 바로가기)
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>

            <Link
              href="/"
              className="flex items-center justify-center w-full sm:w-auto bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold py-3.5 px-6 rounded-2xl text-sm transition-colors border border-zinc-200/50"
            >
              목록으로 돌아가기
            </Link>
          </div>
        </article>
      </main>

      {/* 미니 푸터 */}
      <footer className="bg-zinc-950 text-zinc-500 py-8 px-6 text-center text-xs">
        <p>© 2026 my-local-info. All rights reserved.</p>
      </footer>
    </div>
  );
}
