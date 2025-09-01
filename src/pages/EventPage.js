// src/pages/EventListPage.jsx
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../layouts/Header";
import MainMenu from "../layouts/MainMenu";
import Footer from "../layouts/Footer";
import { events, getEventStatus, formatPeriod } from "../data/events";

/**
 * 한 번에 보여줄 카드 개수
 * - "더 보기" 버튼을 누를 때마다 이 수만큼 추가로 노출
 */
const PAGE_SIZE = 8;

const statusClass = (s) =>
  s === "진행중"
    ? "bg-black text-white" //진행중
    : s === "예정"
    ? "bg-gray-200 text-gray-800" //예정
    : "bg-gray-100 text-gray-600 line-through"; //그 외

function EventListPage() {
  /**
   * 리스트 정렬 로직
   * 1) 상태 우선순위: 진행중(0) > 예정(1) > 종료(2)
   * 2) 같은 상태끼리는 시작일 내림차순(가장 최근 시작일이 먼저)
   * - 의존성 배열을 []로 둔 이유:
   *   import된 정적 데이터(events)가 런타임에 바뀌지 않는 전제면
   *   최초 한 번만 계산해도 충분해서 성능상 이점.
   *   만약 외부에서 events가 변하는 환경이라면 [events]로 변경하세요.
   */

  //useMemo() : 값을 메모이즈(캐싱)해서, 의존성이 바뀌지 않는 한 같은 값을 재사용
  //            비싼 계산을 줄이거나, 객체/배열의 "참조 동일성"을 안정화
  // - 시그니처: const memoized = useMemo(() => 계산식, [deps])
  // - 동작: deps가 바뀔 때만 콜백을 실행해 새 값을 계산하고, 그렇지 않으면 이전 값을 그대로 반환.
  // - 언제? 렌더 중에 동작합니다(사이드이펙트 금지).

  const sorted = useMemo(() => {
    //정렬
    const order = { 진행중: 0, 예정: 1, 종료: 2 };
    const now = new Date();

    return [...events]
      .map((ev) => ({ ev, status: getEventStatus(ev, now) })) // 상태 미리 계산
      .sort((a, b) => {
        // 1단계: 상태 우선순위
        const byStatus = order[a.status] - order[b.status];
        if (byStatus !== 0) return byStatus;

        // 2단계: 시작일 내림차순(문자열 YYYY-MM-DD 비교 가능)
        return b.ev.startDate.localeCompare(a.ev.startDate);
      })
      .map(({ ev }) => ev); // 정렬 후 원본 이벤트만 추출
  }, []);

  /**
   * 현재 화면에 보여줄 개수
   * - 초기엔 PAGE_SIZE만큼 보여주고, 버튼으로 누적 증가
   */
  const [visible, setVisible] = useState(PAGE_SIZE);

  // 잘라서 그리드에 뿌릴 뷰 배열
  const view = sorted.slice(0, visible);

  return (
    <div className="font-sans bg-white min-h-screen">
      {/* 상단 공통 레이아웃 */}
      <Header />
      <MainMenu />

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* 페이지 타이틀: 좌측 검은색 라인으로 포인트 주기 */}
        <h2 className="text-2xl font-bold border-l-4 border-black pl-3 mb-6 text-gray-900">
          이벤트
        </h2>

        {/**
         * 그리드 레이아웃
         * - 반응형으로 1~4열까지 확장
         * - 카드 개수가 많아지면 페이지 전체 높이는 자동으로 증가(overflow 미지정)
         */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {view.map((ev) => {
            // 각 카드에서 상태 계산 (상태 뱃지/스타일에 사용)
            const status = getEventStatus(ev);

            return (
              <li
                key={ev.id} // 고유 id로 키 부여 (리스트 성능/안정성)
                className="bg-white rounded-lg shadow hover:shadow-lg transition transform hover:-translate-y-1"
              >
                {/* 썸네일 영역을 클릭해 상세로 이동 */}
                <Link to={`/events/${ev.id}`} className="no-underline">
                  {/**
                   * aspect-[4/3] : 이미지 로딩 전에도 레이아웃 높이 확보(CLS 방지)
                   * object-cover  : 크롭을 허용해 꽉 차게 채우기
                   * loading="lazy": 스크롤 아래 이미지는 지연 로딩
                   */}
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-t-lg bg-gray-100">
                    <img
                      src={ev.thumb}
                      alt={ev.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </Link>

                {/* 카드 본문: 제목/기간/상태/요약/CTA */}
                <div className="p-4">
                  {/* 제목 클릭 시 상세 이동 */}
                  <Link to={`/event/${ev.id}`} className="no-underline">
                    {/**
                     * line-clamp-2: 두 줄 이후 잘라서 말줄임
                     *  - Tailwind line-clamp 플러그인 필요 (없으면 그냥 무시됨)
                     */}
                    <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">
                      {ev.title}
                    </h3>
                  </Link>

                  {/* 기간 표시: 2025.09.01 ~ 09.30 형식 */}
                  <p className="text-sm text-gray-600 mt-1">
                    {formatPeriod(ev)}
                  </p>

                  {/* 상태 뱃지 + 태그(최대 2개 노출) */}
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-block text-xs px-2 py-1 rounded ${statusClass(
                        status
                      )}`}
                    >
                      {status}
                    </span>

                    {/* 태그는 최대 2개만 보여주고 더 길면 상세에서 확인 */}
                    {ev.tags?.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="inline-block text-xs px-2 py-1 rounded bg-gray-100 text-gray-700"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* 한 줄 요약(2줄 제한) */}
                  <p className="text-sm text-gray-700 mt-2 line-clamp-2">
                    {ev.summary}
                  </p>

                  {/* CTA 버튼: 상세 페이지로 이동 */}
                  <Link
                    to={`/event/${ev.id}`}
                    className="inline-block mt-3 px-4 py-2 bg-black text-white rounded-full text-sm font-semibold hover:bg-gray-800 transition no-underline"
                  >
                    자세히 보기
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

        {/* 더 보기: 현재 보이는 개수 < 전체 개수일 때만 노출 */}
        {visible < sorted.length && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)} // 보기 개수 누적 증가
              className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              더 보기
            </button>
          </div>
        )}

        {/* 데이터가 0개일 때의 빈 상태(Empty State) */}
        {sorted.length === 0 && (
          <div className="text-center text-gray-600 py-16">
            진행 중인 이벤트가 없습니다.
          </div>
        )}
      </main>

      {/* 하단 공통 레이아웃 */}
      <Footer />
    </div>
  );
}

/**
 *  중요: default export에서는 컴포넌트를 "호출"하지 말고 "참조"만 내보내야 함.
 *   잘못된 예) export default EventListPage();
 *   올바른 예) export default EventListPage;
 */
export default EventListPage;

//⚠️ 보충 설명
// statusClass: 진행중/예정/종료 문자열에 따라 Tailwind 클래스를 바꿔 뱃지 디자인을 통일.
// useMemo(sorted): 상태 우선 정렬 + 시작일 내림차순을 최초 한 번 계산(성능 향상).
// 동적 데이터면 []를 [events]로 바꾸세요.
// PAGE_SIZE & visible: 리스트를 한 번에 다 뿌리면 너무 길어지니, 초기 6개 → “더 보기”로 6개씩 추가.
// 그리드 & 자동 페이지 높이: 그리드 항목이 늘어나면 페이지 전체 높이가 자동으로 증가(별도의 height나 overflow를 주지 않음).
// aspect-[4/3]: 이미지 로딩 전에도 카드 높이가 확보되어 레이아웃이 흔들리지 않음(CLS 방지).
// line-clamp-2: 2줄 이후 말줄임(플러그인 필요). 없으면 나중에 CSS로 display: -webkit-box 등 커스텀 가능.
// export default 버그 수정: export default EventListPage();는 컴포넌트를 즉시 호출해버려서 React 컴포넌트로 동작하지 않음.
// 반드시 참조만 내보내야 함: export default EventListPage;.
