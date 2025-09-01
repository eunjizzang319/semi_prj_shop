// src/pages/ShoppingCart.jsx
import React, { useMemo, useState, useEffect } from "react";
import Header from "../layouts/Header";
import MainMenu from "../layouts/MainMenu";
import Footer from "../layouts/Footer";

/**
 * 데모용 초기 장바구니 데이터
 * 실제에선 서버/스토리지에서 불러오면 됨
 */
const mockCart = [
  {
    id: "op_1",
    name: "원피스",
    img: "/images/woman-9488137_1280.jpg",
    price: 39000, // 단가(숫자)
    discount: 2000, // 할인액(숫자) — 없으면 0
    shippingType: "일반배송",
    shippingFee: 3000, // 배송비(숫자) — 없으면 0
    qty: 1, // 수량
  },
];

/** 문자열 가격을 숫자로 안전 변환 ("₩29,900" → 29900) */
const toNumber = (v) =>
  typeof v === "number" ? v : Number(String(v).replace(/[^\d.-]/g, ""));

/** 숫자를 KRW 형식으로 포맷 (29900 → "29,900원") */
const toKRW = (n) => toNumber(n).toLocaleString("ko-KR") + "원";

const ShoppingCart = () => {
  /**
   * cart 상태로 장바구니를 **관리**합니다.
   * - 첫 렌더 시 sessionStorage("cart")가 있으면 그걸 사용
   * - 없으면 mockCart로 초기화
   *   (이렇게 해야 수량 변경 시 즉시 리렌더링되어 합계가 바로 바뀜)
   */
  const [cart, setCart] = useState(() => {
    try {
      const raw = sessionStorage.getItem("cart");
      return raw ? JSON.parse(raw) : mockCart;
    } catch {
      return mockCart;
    }
  });

  /**
   * 수량 변경 핸들러 (Controlled input)
   * - 최소 1 보장
   * - 해당 항목만 불변 업데이트(map)
   * - setCart가 호출되면 리렌더링 → 화면의 합계들이 즉시 갱신됨
   */
  const changeQty = (id, val) => {
    const q = Math.max(1, parseInt(val || "1", 10));
    setCart((prev) =>
      prev.map((it) => (it.id === id ? { ...it, qty: q } : it))
    );
  };

  /**
   * 합계 계산
   * - cart가 바뀔 때마다 재계산되도록 useMemo 사용
   * - 각각: 상품총(단가*수량), 총배송비, 총할인, 결제예정(총합)
   */
  const { subtotal, totalShipping, totalDiscount, grandTotal } = useMemo(() => {
    const subtotal = cart.reduce(
      (s, v) => s + toNumber(v.price) * (v.qty ?? 1),
      0
    );
    const totalShipping = cart.reduce(
      (s, v) => s + toNumber(v.shippingFee || 0),
      0
    );
    const totalDiscount = cart.reduce(
      (s, v) => s + toNumber(v.discount || 0),
      0
    );
    return {
      subtotal,
      totalShipping,
      totalDiscount,
      grandTotal: subtotal + totalShipping - totalDiscount,
    };
  }, [cart]);

  /**
   * (선택) 카트 내용이 바뀔 때마다 sessionStorage에도 저장
   * - 새로고침/재방문 시 유지하고 싶을 때 유용
   */
  useEffect(() => {
    sessionStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <div className="font-sans bg-white min-h-screen">
      {/* 상단 공통 */}
      <Header />
      <MainMenu />

      {/* 페이지 헤더 */}
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <h2 className="text-2xl font-bold border-l-4 border-black pl-3 mb-4 text-gray-900">
          장바구니
        </h2>

        {/* 장바구니 표 */}
        <div className="bg-white border border-gray-200 rounded-lg shadow overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black text-white text-sm">
                <th className="p-3 w-12">
                  <input type="checkbox" aria-label="전체선택" />
                </th>
                <th className="p-3 w-20">이미지</th>
                <th className="p-3">상품정보</th>
                <th className="p-3 w-24">수량</th>
                <th className="p-3 w-32">상품금액</th>
                <th className="p-3 w-28">할인금액</th>
                <th className="p-3 w-28">배송구분</th>
                <th className="p-3 w-24">배송비</th>
                <th className="p-3 w-40">선택</th>
              </tr>
            </thead>

            <tbody className="text-gray-800">
              {cart.map((item) => {
                // 라인 합계(단가 * 수량)
                const lineTotal = toNumber(item.price) * (item.qty ?? 1);

                return (
                  <tr key={item.id} className="border-t">
                    <td className="p-3 align-middle">
                      <input type="checkbox" name="buy_item" value={item.id} />
                    </td>

                    <td className="p-3">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded"
                      />
                    </td>

                    <td className="p-3">
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-sm text-gray-500">
                        상품코드: {item.id}
                      </div>
                    </td>

                    <td className="p-3">
                      {/* ✅ Controlled input: value + onChange */}
                      <input
                        type="number"
                        min={1}
                        value={item.qty}
                        onChange={(e) => changeQty(item.id, e.target.value)}
                        className="w-20 border border-gray-200 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                      />
                    </td>

                    {/* ✅ 곱한 뒤에 포맷한다(toKRW(lineTotal)) */}
                    <td className="p-3 font-semibold">{toKRW(lineTotal)}</td>

                    <td className="p-3 text-gray-700">
                      {item.discount ? `- ${toKRW(item.discount)}` : "-"}
                    </td>

                    <td className="p-3">{item.shippingType}</td>

                    <td className="p-3">
                      {item.shippingFee ? toKRW(item.shippingFee) : "무료"}
                    </td>

                    <td className="p-3">
                      <div className="flex flex-col gap-2">
                        <button className="px-3 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800 transition">
                          주문하기
                        </button>
                        <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition">
                          삭제
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {/* 합계 행 (상단 useMemo로 계산된 값 사용) */}
              <tr className="border-t bg-gray-50">
                <td colSpan={9} className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 text-sm">
                    <div className="text-gray-700">
                      상품총금액:{" "}
                      <span className="font-semibold text-gray-900">
                        {toKRW(subtotal)}
                      </span>
                    </div>
                    <div className="text-gray-300 hidden sm:block">|</div>
                    <div className="text-gray-700">
                      총 배송비:{" "}
                      <span className="font-semibold text-gray-900">
                        {toKRW(totalShipping)}
                      </span>
                    </div>
                    <div className="text-gray-300 hidden sm:block">|</div>
                    <div className="text-gray-700">
                      총 할인:{" "}
                      <span className="font-semibold text-gray-900">
                        - {toKRW(totalDiscount)}
                      </span>
                    </div>
                    <div className="text-gray-300 hidden sm:block">=</div>
                    <div className="text-gray-900">
                      결제예정금액:{" "}
                      <span className="font-bold">{toKRW(grandTotal)}</span>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 하단 액션 버튼들 */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-6">
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition">
              선택상품 삭제
            </button>
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition">
              장바구니 비우기
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800 transition">
              전체상품 주문
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition">
              선택상품 주문
            </button>
          </div>
        </div>

        {/* 하단 여백 */}
        <div className="h-10" />
      </div>

      <Footer />
    </div>
  );
};

export default ShoppingCart;
