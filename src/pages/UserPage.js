<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { shopUsers } from '../data/shopUsers';
import MainMenu from '../layouts/MainMenu';
import Footer from '../layouts/Footer';
=======
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import MainMenu from "../layouts/MainMenu";
// import Footer from "../layouts/Footer";
// import { shopUsers } from "../data/shopUsers";
// import Header from "../layouts/Header";

// const DEFAULT = Array.isArray(shopUsers) ? shopUsers[0] : shopUsers;

// const UserPage = () => {
//   const [user] = useState(() => {
//     const raw = sessionStorage.getItem("currentUser");
//     return raw ? JSON.parse(raw) : { cart: [], ...DEFAULT };
//   });

//   return (
//     <div className="bg-white font-sans min-h-screen">
//       <Header />
//       <MainMenu />

//       {/* 메인 컨테이너 */}
//       <main className="max-w-5xl mx-auto p-6">
//         {/* 회원 정보 카드 */}
//         <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-8">
//           <h2 className="text-xl font-bold mb-4 text-gray-900">회원 정보</h2>
//           <div className="mb-4 p-3 border rounded text-gray-800">
//             <p>
//               <span className="font-semibold">아이디:</span> {user?.id}
//             </p>
//             <p>
//               <span className="font-semibold">이름:</span> {user?.name}
//             </p>
//             <p>
//               <span className="font-semibold">이메일:</span> {user?.email}
//             </p>
//             <p>
//               <span className="font-semibold">연락처:</span> {user?.num}
//             </p>
//           </div>
//           <div className="mt-4">
//             <Link
//               to="update"
//               className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
//             >
//               회원정보 수정
//             </Link>
//           </div>
//         </div>
//       </main>

//       {/* 주문 내역 */}
//       <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-8">
//         <h2 className="text-xl font-bold mb-4 text-gray-900">주문 내역</h2>
//         <table className="w-full border-collapse">
//           <thead>
//             <tr className="bg-black text-white text-left">
//               <th className="p-3">주문번호</th>
//               <th className="p-3">상품명</th>
//               <th className="p-3">가격</th>
//               <th className="p-3">상태</th>
//             </tr>
//           </thead>
//           <tbody>
//             {(user?.cart ?? []).map((item, idx) => (
//               <tr key={idx} className="border-t">
//                 <td className="p-3">{item.orderNo}</td>
//                 <td className="p-3">{item.productName}</td>
//                 <td className="p-3">{item.price}</td>
//                 <td
//                   className={`p-3 font-semibold ${
//                     item.state === "배송 완료"
//                       ? "text-green-600"
//                       : "text-yellow-600"
//                   }`}
//                 >
//                   {item.state}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* 배송지 관리 */}
//       <div className="bg-white border border-gray-200 rounded-lg shadow p-6">
//         <h2 className="text-xl font-bold mb-4 text-gray-900">배송지 관리</h2>
//         <p className="mb-2 text-gray-800">
//           <span className="font-semibold">기본 배송지:</span> 서울시 성남구
//           분당동 123-4
//         </p>
//         <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
//           배송지 변경
//         </button>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default UserPage;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainMenu from "../layouts/MainMenu";
import Footer from "../layouts/Footer";
import { shopUsers } from "../data/shopUsers";
import Header from "../layouts/Header";

const DEFAULT = Array.isArray(shopUsers) ? shopUsers[0] : shopUsers || {};

const normalizeUser = (u = {}) => ({
  id: u.id ?? u.userId ?? "",
  name: u.name ?? "",
  email: u.email ?? u.mail ?? "",
  num: u.num ?? u.phone ?? "",
  cart: Array.isArray(u.cart) ? u.cart : [],
});

const readJSON = (key) => {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const resolveInitialUser = () => {
  // 우선순위: 로그인 사용자(authUser) > currentUser > 회원가입 임시(joinTemp) > DEFAULT
  const authUser = readJSON("authUser");
  const currentUser = readJSON("currentUser");
  const joinTemp = readJSON("joinTemp");

  return normalizeUser(authUser || currentUser || joinTemp || DEFAULT);
};
>>>>>>> 6752ff4 (250901 PM05:23)

// 마이페이지
const UserPage = () => {
  const [user, setUser] = useState(resolveInitialUser);

  // 만약 currentUser가 비어 있고 joinTemp만 있다면,
  // 한 번 currentUser로 승격 저장해 두면 이후에도 안정적으로 표시됨.
  useEffect(() => {
    const hasCurrent = !!readJSON("currentUser");
    const joinTemp = readJSON("joinTemp");
    if (!hasCurrent && joinTemp) {
      const fixed = normalizeUser(joinTemp);
      sessionStorage.setItem("currentUser", JSON.stringify(fixed));
      setUser(fixed);
    }
  }, []);

  return (
    <div className="bg-white font-sans min-h-screen">
      <Header />
      <MainMenu />

      {/* 메인 컨테이너 */}
      <main className="max-w-5xl mx-auto p-6">
        {/* 회원 정보 카드 */}
        <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-gray-900">회원 정보</h2>
          <div className="mb-4 p-3 border rounded text-gray-800">
            <p>
              <span className="font-semibold">아이디:</span> {user.id}
            </p>
            <p>
              <span className="font-semibold">이름:</span> {user.name}
            </p>
            <p>
              <span className="font-semibold">이메일:</span> {user.email}
            </p>
            <p>
              <span className="font-semibold">연락처:</span> {user.num}
            </p>
          </div>
          <div className="mt-4">
            {/* Outlet 안 쓰는 라우팅이면 절대경로 사용 권장 */}
            <Link
              to="/user/update"
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition no-underline"
            >
              회원정보 수정
            </Link>
          </div>
        </div>
      </main>

      {/* 주문 내역 */}
      <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900">주문 내역</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-black text-white text-left">
              <th className="p-3">주문번호</th>
              <th className="p-3">상품명</th>
              <th className="p-3">가격</th>
              <th className="p-3">상태</th>
            </tr>
          </thead>
          <tbody>
            {(user.cart ?? []).map((item, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-3">{item.orderNo}</td>
                <td className="p-3">{item.productName}</td>
                <td className="p-3">{item.price}</td>
                <td
                  className={`p-3 font-semibold ${
                    item.state === "배송 완료"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {item.state}
                </td>
              </tr>
<<<<<<< HEAD
            </thead>
            <tbody>
              {user.cart.map((item, idx) => (
                <tr key={idx} className="border-t">
                  <td className="p-3">{item.orderNo}</td>
                  <td className="p-3">{item.productName}</td>
                  <td className="p-3">{item.price}</td>
                  <td
                    className={`p-3 font-semibold ${
                      item.state === '배송 완료'
                        ? 'text-green-600'
                        : 'text-yellow-600'
                    }`}
                  >
                    {item.state}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
=======
            ))}
            {(user.cart ?? []).length === 0 && (
              <tr className="border-t">
                <td className="p-3 text-gray-500" colSpan={4}>
                  주문 내역이 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
>>>>>>> 6752ff4 (250901 PM05:23)
      </div>

      {/* 배송지 관리 */}
      <div className="bg-white border border-gray-200 rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-900">배송지 관리</h2>
        <p className="mb-2 text-gray-800">
          <span className="font-semibold">기본 배송지:</span> 서울시 성남구
          분당동 123-4
        </p>
        <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
          배송지 변경
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default UserPage;
