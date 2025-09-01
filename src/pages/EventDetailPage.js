import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../layouts/Header";
import MainMenu from "../layouts/MainMenu";
import Footer from "../layouts/Footer";
import { events, getEventStatus, formatPeriod } from "../data/events";

export default function EventDetailPage() {
  const { id } = useParams();

  const event = useMemo(
    () => events.find((e) => e.id === id || e.slug === id),
    [id]
  );

  if (!event) {
    return (
      <div className="font-sans bg-white min-h-screen">
        <Header />
        <MainMenu />
        <main className="max-w-6xl mx-auto px-4 py-12">
          <div className="bg-white border border-gray-200 rounded-lg shadow p-8 text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              이벤트를 찾을 수 없습니다.
            </h2>
            <p className="text-gray-600 mb-6">
              주소를 다시 확인하거나 이벤트 목록으로 돌아가세요.
            </p>
            <Link
              to="/events"
              className="inline-block px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition no-underline"
            >
              이벤트 목록
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const status = getEventStatus(event);

  return (
    <div className="font-sans bg-white min-h-screen">
      <Header />
      <MainMenu />

      {/* 히어로 */}
      <section className="bg-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <nav className="text-sm text-gray-600 mb-3">
            <Link to="/events" className="hover:text-gray-900 no-underline">
              이벤트
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900">{event.title}</span>
          </nav>
          <div className="aspect-[5/2] w-full overflow-hidden rounded-lg bg-gray-200">
            <img
              src={event.hero || event.thumb}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900">{event.title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-700">{formatPeriod(event)}</span>
          <span
            className={`ml-2 inline-block text-xs px-2 py-1 rounded ${
              status === "진행중"
                ? "bg-black text-white"
                : status === "예정"
                ? "bg-gray-200 text-gray-800"
                : "bg-gray-100 text-gray-600 line-through"
            }`}
          >
            {status}
          </span>
          {event.tags?.map((t) => (
            <span
              key={t}
              className="inline-block text-xs px-2 py-1 rounded bg-gray-100 text-gray-700"
            >
              #{t}
            </span>
          ))}
        </div>

        <p className="mt-4 text-gray-800">{event.summary}</p>

        {/* 상세 콘텐츠 영역(필요시 자유롭게 확장) */}
        <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border border-gray-200 rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              이벤트 안내
            </h2>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>행사 기간 내 결제 완료 건에 한해 혜택이 적용됩니다.</li>
              <li>
                쿠폰은 ID당 1회 사용 가능하며 일부 품목은 제외될 수 있습니다.
              </li>
              <li>재고 소진 시 조기 종료될 수 있습니다.</li>
              <li>자세한 내용은 고객센터로 문의해 주세요.</li>
            </ul>
            {/* 필요하면 상세 이미지들을 추가로 노출 */}
            {/* <img src="/events/ev01_detail_1.jpg" alt="" className="mt-6 rounded" /> */}
          </div>

          <aside className="bg-white border border-gray-200 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              유의사항
            </h3>
            <ol className="list-decimal pl-5 text-gray-700 space-y-1">
              <li>주문 취소/반품 시 이벤트 혜택이 회수될 수 있습니다.</li>
              <li>중복 할인/쿠폰 적용은 별도 안내에 따릅니다.</li>
              <li>시스템/네트워크 장애 발생 시 일정이 조정될 수 있습니다.</li>
            </ol>

            <div className="mt-6">
              <Link
                to="/events"
                className="inline-block px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition no-underline"
              >
                목록으로
              </Link>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}
