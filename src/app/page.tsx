"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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

export default function Home() {
  const [items, setItems] = useState<InfoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/data/local-info.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("데이터를 가져오는 데 실패했습니다.");
        }
        return res.json();
      })
      .then((data: InfoItem[]) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "오류가 발생했습니다.");
        setLoading(false);
      });
  }, []);

  const events = items.filter((item) => item.category === "행사");
  const benefits = items.filter((item) => item.category === "혜택");

  return (
    <div className="flex flex-col min-h-screen bg-amber-50/30 text-zinc-800 antialiased font-sans">
      {/* 1. 상단 헤더 */}
      <header className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white py-12 px-6 shadow-md">
        {/* 장식용 원형 배경 */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-amber-400/20 rounded-full blur-2xl"></div>

        <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-semibold uppercase tracking-wider mb-3">
              🍊 성남시 생활 가이드
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              성남시 우리 동네 생활 정보
            </h1>
            <p className="mt-2 text-amber-50 text-sm md:text-base font-medium">
              성남시의 행사, 축제 소식과 다양한 지원금 및 복지 혜택을 한눈에 모아보세요.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
            <span className="text-xs text-amber-100 bg-black/10 px-3 py-1.5 rounded-lg border border-white/10">
              오늘 날짜: <strong className="text-white">2026년 5월 26일</strong>
            </span>
          </div>
        </div>
      </header>

      {/* 메인 본문 콘텐츠 */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-10 md:py-14">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-zinc-500 text-sm">정보를 불러오는 중입니다...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-8 rounded-2xl text-center shadow-xs">
            <p className="font-semibold text-lg">데이터 로드 오류</p>
            <p className="text-sm mt-1 text-red-600">{error}</p>
          </div>
        ) : (
          <div className="space-y-16">
            {/* 2. 이번 달 행사/축제 섹션 */}
            <section>
              <div className="flex items-center gap-3 mb-6 border-b border-amber-100 pb-3">
                <span className="text-2xl">🎉</span>
                <h2 className="text-xl md:text-2xl font-bold text-zinc-950">
                  이번 달 주요 행사 및 축제
                </h2>
                <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  {events.length}건
                </span>
              </div>

              {events.length === 0 ? (
                <p className="text-zinc-500 text-center py-10">현재 등록된 행사 정보가 없습니다.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {events.map((event) => (
                    <article
                      key={event.id}
                      className="group flex flex-col justify-between bg-white rounded-2xl border border-amber-100/60 p-5 shadow-xs hover:shadow-md hover:border-amber-200/80 transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      <div>
                        {/* 카드 상단 헤더 */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-2.5 py-1 rounded-md">
                            {event.category}
                          </span>
                          <span className="text-xs text-zinc-400">ID: {event.id}</span>
                        </div>

                        {/* 제목 */}
                        <h3 className="text-lg font-bold text-zinc-900 group-hover:text-orange-600 transition-colors line-clamp-1 mb-3">
                          {event.title}
                        </h3>

                        {/* 요약 */}
                        <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3 mb-5">
                          {event.summary}
                        </p>
                      </div>

                      {/* 세부 항목 정보 */}
                      <div className="space-y-2 border-t border-zinc-50 pt-4 mt-auto">
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="text-sm shrink-0">📅</span>
                          <span className="truncate">
                            {event.startDate} ~ {event.endDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="text-sm shrink-0">📍</span>
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="text-sm shrink-0">👥</span>
                          <span className="truncate">{event.target}</span>
                        </div>

                        {/* 하단 링크 버튼 */}
                        <Link
                          href={`/detail/${event.id}`}
                          className="mt-4 flex items-center justify-center gap-1.5 w-full bg-amber-50 hover:bg-amber-100/80 text-amber-900 font-semibold py-2 px-3 rounded-xl text-xs transition-colors duration-200"
                        >
                          자세한 내용 보기
                          <svg
                            className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* 3. 지원금/혜택 정보 섹션 */}
            <section>
              <div className="flex items-center gap-3 mb-6 border-b border-emerald-100 pb-3">
                <span className="text-2xl">💰</span>
                <h2 className="text-xl md:text-2xl font-bold text-zinc-950">
                  내가 받을 수 있는 지원금 및 혜택
                </h2>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  {benefits.length}건
                </span>
              </div>

              {benefits.length === 0 ? (
                <p className="text-zinc-500 text-center py-10">현재 등록된 혜택 정보가 없습니다.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {benefits.map((benefit) => (
                    <article
                      key={benefit.id}
                      className="group flex flex-col justify-between bg-white rounded-2xl border border-emerald-100/50 p-5 shadow-xs hover:shadow-md hover:border-emerald-200/80 transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      <div>
                        {/* 카드 상단 헤더 */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-md">
                            {benefit.category}
                          </span>
                          <span className="text-xs text-zinc-400">ID: {benefit.id}</span>
                        </div>

                        {/* 제목 */}
                        <h3 className="text-lg font-bold text-zinc-900 group-hover:text-emerald-600 transition-colors line-clamp-1 mb-3">
                          {benefit.title}
                        </h3>

                        {/* 요약 */}
                        <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3 mb-5">
                          {benefit.summary}
                        </p>
                      </div>

                      {/* 세부 항목 정보 */}
                      <div className="space-y-2 border-t border-zinc-50 pt-4 mt-auto">
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="text-sm shrink-0">📅</span>
                          <span className="truncate">
                            신청 기간: {benefit.startDate} ~ {benefit.endDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="text-sm shrink-0">📍</span>
                          <span className="truncate">{benefit.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="text-sm shrink-0">👥</span>
                          <span className="truncate">{benefit.target}</span>
                        </div>

                        {/* 하단 링크 버튼 */}
                        <Link
                          href={`/detail/${benefit.id}`}
                          className="mt-4 flex items-center justify-center gap-1.5 w-full bg-emerald-50 hover:bg-emerald-100/80 text-emerald-900 font-semibold py-2 px-3 rounded-xl text-xs transition-colors duration-200"
                        >
                          지원금 신청하러 가기
                          <svg
                            className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* 4. 하단 푸터 */}
      <footer className="bg-zinc-900 text-zinc-400 border-t border-zinc-800 py-10 px-6 mt-16 text-center text-xs md:text-sm">
        <div className="max-w-5xl mx-auto space-y-4">
          <p className="font-semibold text-zinc-300">성남시 우리 동네 생활 정보 서비스</p>
          <p className="leading-relaxed">
            본 사이트에서 제공하는 정보는 대한민국 **공공데이터포털(data.go.kr)**의 실시간 공공데이터를 기반으로 하며, AI 기술을 통해 이해하기 쉽게 재가공한 것입니다. 정확한 내용은 각 제공기관의 공식 공고문을 확인하시기 바랍니다.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-zinc-500 pt-4 border-t border-zinc-800">
            <span>출처: 공공데이터포털</span>
            <span className="hidden sm:inline">|</span>
            <span>최종 업데이트: 2026년 5월 26일</span>
            <span className="hidden sm:inline">|</span>
            <span>© 2026 my-local-info. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
