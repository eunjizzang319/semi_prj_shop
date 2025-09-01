<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MainMenu from '../layouts/MainMenu';
import Footer from '../layouts/Footer';
import { shopUsers } from '../data/shopUsers';
import UserPage from './UserPage';
=======
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MainMenu from "../layouts/MainMenu";
import Footer from "../layouts/Footer";
import { shopUsers } from "../data/shopUsers";
import Header from "../layouts/Header";
import SignedLogin from "../layouts/SignedLogin";

const DEFAULT = Array.isArray(shopUsers) ? shopUsers[0] : shopUsers;
>>>>>>> 6752ff4 (250901 PM05:23)

// 회원정보 수정
const UserUpdatePage = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const raw = sessionStorage.getItem("currentUser");
    return raw ? JSON.parse(raw) : { cart: [], ...DEFAULT };
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const saveHandler = (e) => {
<<<<<<< HEAD
    alert('회원 정보가 성공적으로 저장되었습니다.');
    setUser(shopUsers);
    // <UserPage />;
=======
    e.preventDefault(); // 새로고침 방지
    sessionStorage.setItem("currentUser", JSON.stringify(user));
    alert("회원 정보가 성공적으로 저장되었습니다.");
    navigate("/user", { replace: true });
>>>>>>> 6752ff4 (250901 PM05:23)
  };

  return (
    <form onSubmit={saveHandler}>
      <div className="bg-white font-sans min-h-screen">
        <Header />
        <SignedLogin />
        <MainMenu />

        {/* 메인 컨테이너 */}
        <main className="max-w-5xl mx-auto p-6">
          {/* 회원 정보 카드 */}
          <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold mb-4 text-gray-900">회원 정보</h2>

            {user && (
              <div className="mb-4 p-3 border rounded text-gray-800">
                <label className="block mb-2">
                  아이디:
                  <input
                    type="text"
                    name="id" // ✅ name 추가
                    value={user.id ?? ""}
                    onChange={changeHandler}
                    className="ml-2 border px-2 py-1 rounded font-semibold"
                  />
                </label>
                <label className="block mb-2">
                  이름:
                  <input
                    type="text"
                    name="name"
                    value={user.name ?? ""}
                    onChange={changeHandler}
                    className="ml-2 border px-2 py-1 rounded font-semibold"
                  />
                </label>
                <label className="block mb-2">
                  이메일:
                  <input
                    type="text"
                    name="email"
                    value={user.email ?? ""}
                    onChange={changeHandler}
                    className="ml-2 border px-2 py-1 rounded font-semibold"
                  />
                </label>
                <label className="block mb-2">
                  연락처:
                  <input
                    type="text"
                    name="num"
                    value={user.num ?? ""}
                    onChange={changeHandler}
                    className="ml-2 border px-2 py-1 rounded font-semibold"
                  />
                </label>
              </div>
            )}

            <div className="mt-4">
              <button
                type="submit"
                className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                회원정보 저장하기
              </button>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </form>
  );
};

export default UserUpdatePage;
