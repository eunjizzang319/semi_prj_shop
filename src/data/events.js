// src/data/events.js
// 이미지는 public/events/ 에 넣으세요. 예: /public/events/ev01_thumb.jpg

/**
 * @typedef {Object} EventItem
 * @property {string} id          // 고유 ID (URL 파라미터용)
 * @property {string} slug        // 사람이 읽기 쉬운 슬러그 (선택)
 * @property {string} title       // 이벤트 제목
 * @property {string} summary     // 카드에서 간단히 보여줄 한 줄 요약
 * @property {string} startDate   // YYYY-MM-DD
 * @property {string} endDate     // YYYY-MM-DD
 * @property {string} thumb       // 리스트 카드 썸네일
 * @property {string} hero        // 상세 상단 배너(히어로 이미지)
 * @property {string[]} tags      // 태그(필터/뱃지용)
 */
export const events = /** @type {EventItem[]} */ ([
  {
    id: "E20250901",
    slug: "fall-new-collection",
    title: "가을 뉴 컬렉션 런칭 기념",
    summary: "신상 최대 20% + 무료배송",
    startDate: "2025-09-01",
    endDate: "2025-09-30",
    thumb: "/events/ev01_thumb.jpg",
    hero: "/events/ev01_hero.jpg",
  },
  {
    id: "E20250830",
    slug: "member-week",
    title: "MEMBER WEEK: 등급별 추가혜택",
    summary: "실버 5% / 골드 10% / 플래티넘 15% 추가",
    startDate: "2025-08-30",
    endDate: "2025-09-15",
    thumb: "/events/ev02_thumb.jpg",
    hero: "/events/ev02_hero.jpg",
  },
  {
    id: "E20250820",
    slug: "late-summer-clearance",
    title: "라스트 서머 클리어런스",
    summary: "여름 시즌오프 최대 70%",
    startDate: "2025-08-20",
    endDate: "2025-09-20",
    thumb: "/events/ev03_thumb.jpg",
    hero: "/events/ev03_hero.jpg",
  },
  {
    id: "E20250910",
    slug: "mid-sept-surprise",
    title: "9월 중순 깜짝특가",
    summary: "단 10일, 한정 수량 특가",
    startDate: "2025-09-10",
    endDate: "2025-09-20",
    thumb: "/events/ev04_thumb.jpg",
    hero: "/events/ev04_hero.jpg",
  },
  {
    id: "E20250901W1",
    slug: "new-weekly-coupon",
    title: "9월 1주차 위클리 쿠폰",
    summary: "전상품 10% 쿠폰 (중복불가)",
    startDate: "2025-09-01",
    endDate: "2025-09-07",
    thumb: "/events/ev05_thumb.jpg",
    hero: "/events/ev05_hero.jpg",
  },
  {
    id: "E20250801",
    slug: "back-to-school",
    title: "백투스쿨 필수템 기획전",
    summary: "상의/하의 세트 구매 시 1만원 추가할인",
    startDate: "2025-08-01",
    endDate: "2025-09-05",
    thumb: "/events/ev06_thumb.jpg",
    hero: "/events/ev06_hero.jpg",
  },
  {
    id: "E20251001",
    slug: "october-fair",
    title: "10월 쇼핑 페어 (예정)",
    summary: "가을 아우터/니트 선런칭",
    startDate: "2025-10-01",
    endDate: "2025-10-07",
    thumb: "/events/ev07_thumb.jpg",
    hero: "/events/ev07_hero.jpg",
  },
  {
    id: "E20250715",
    slug: "summer-gift-ended",
    title: "여름 구매사은 이벤트 (종료)",
    summary: "5만원 이상 증정품 제공",
    startDate: "2025-07-15",
    endDate: "2025-08-15",
    thumb: "/events/ev08_thumb.jpg",
    hero: "/events/ev08_hero.jpg",
  },
  {
    id: "E20250901",
    slug: "fall-new-collection",
    title: "가을 뉴 컬렉션 런칭 기념",
    summary: "신상 최대 20% + 무료배송",
    startDate: "2025-09-01",
    endDate: "2025-09-30",
    thumb: "/events/ev01_thumb.jpg",
    hero: "/events/ev01_hero.jpg",
  },
  {
    id: "E20250830",
    slug: "member-week",
    title: "MEMBER WEEK: 등급별 추가혜택",
    summary: "실버 5% / 골드 10% / 플래티넘 15% 추가",
    startDate: "2025-08-30",
    endDate: "2025-09-15",
    thumb: "/events/ev02_thumb.jpg",
    hero: "/events/ev02_hero.jpg",
  },
  {
    id: "E20250820",
    slug: "late-summer-clearance",
    title: "라스트 서머 클리어런스",
    summary: "여름 시즌오프 최대 70%",
    startDate: "2025-08-20",
    endDate: "2025-09-20",
    thumb: "/events/ev03_thumb.jpg",
    hero: "/events/ev03_hero.jpg",
  },
  {
    id: "E20250910",
    slug: "mid-sept-surprise",
    title: "9월 중순 깜짝특가",
    summary: "단 10일, 한정 수량 특가",
    startDate: "2025-09-10",
    endDate: "2025-09-20",
    thumb: "/events/ev04_thumb.jpg",
    hero: "/events/ev04_hero.jpg",
  },
  {
    id: "E20250901W1",
    slug: "new-weekly-coupon",
    title: "9월 1주차 위클리 쿠폰",
    summary: "전상품 10% 쿠폰 (중복불가)",
    startDate: "2025-09-01",
    endDate: "2025-09-07",
    thumb: "/events/ev05_thumb.jpg",
    hero: "/events/ev05_hero.jpg",
  },
  {
    id: "E20250801",
    slug: "back-to-school",
    title: "백투스쿨 필수템 기획전",
    summary: "상의/하의 세트 구매 시 1만원 추가할인",
    startDate: "2025-08-01",
    endDate: "2025-09-05",
    thumb: "/events/ev06_thumb.jpg",
    hero: "/events/ev06_hero.jpg",
  },
  {
    id: "E20251001",
    slug: "october-fair",
    title: "10월 쇼핑 페어 (예정)",
    summary: "가을 아우터/니트 선런칭",
    startDate: "2025-10-01",
    endDate: "2025-10-07",
    thumb: "/events/ev07_thumb.jpg",
    hero: "/events/ev07_hero.jpg",
  },
  {
    id: "E20250715",
    slug: "summer-gift-ended",
    title: "여름 구매사은 이벤트 (종료)",
    summary: "5만원 이상 증정품 제공",
    startDate: "2025-07-15",
    endDate: "2025-08-15",
    thumb: "/events/ev08_thumb.jpg",
    hero: "/events/ev08_hero.jpg",
  },
]);

/** 상태 계산 유틸 (리스트/상세 공용) */
export const getEventStatus = (ev, now = new Date()) => {
  const s = new Date(ev.startDate + "T00:00:00");
  const e = new Date(ev.endDate + "T23:59:59");
  if (now < s) return "예정";
  if (now > e) return "종료";
  return "진행중";
};

/** YYYY.MM.DD ~ MM.DD 형태로 표시 */
export const formatPeriod = (ev) => {
  const s = new Date(ev.startDate);
  const e = new Date(ev.endDate);
  const pad = (n) => String(n).padStart(2, "0");
  const sd = `${s.getFullYear()}.${pad(s.getMonth() + 1)}.${pad(s.getDate())}`;
  const ed = `${pad(e.getMonth() + 1)}.${pad(e.getDate())}`;
  return `${sd} ~ ${ed}`;
};
