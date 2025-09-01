<<<<<<< HEAD
import React from 'react';
=======
import React from "react";
//Footer 페이지 말 그대로 홈페이지 하단에 보이는 텍스트를 꾸미는 페이지로 여기서 하단을 꾸밀 수 있는 페이지이다.
>>>>>>> 6752ff4 (250901 PM05:23)

const Footer = () => (
  <footer className="bg-gray-800 text-gray-300">
    <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
      <div>
        <h4 className="font-bold text-white text-base mb-4">고객센터</h4>
        <p className="text-2xl font-bold text-white">1588-1234</p>
        <p>업무시간: 평일 10:00 - 17:00</p>
        <p>휴무일: 주말 및 공휴일</p>
      </div>
      <div>
        <h4 className="font-bold text-white text-base mb-4">회사 정보</h4>
        <p>회사명: (주)SoleMate</p>
        <p>대표자명: 홍길동</p>
        <p>주소: 경기도 성남시 분당구 판교역로 235</p>
        <p>사업자등록번호: 123-45-67890</p>
      </div>
      <div>
        <h4 className="font-bold text-white text-base mb-4">계좌 정보</h4>
        <p>은행: SoleMate 은행</p>
        <p>계좌번호: 123-456-789012</p>
        <p>예금주: (주)SoleMate</p>
      </div>
      <div>
        <h4 className="font-bold text-white text-base mb-4">Follow Us</h4>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-white">
            <i className="fab fa-instagram fa-lg"></i>
          </a>
          <a href="#" className="hover:text-white">
            <i className="fab fa-facebook-f fa-lg"></i>
          </a>
          <a href="#" className="hover:text-white">
            <i className="fab fa-youtube fa-lg"></i>
          </a>
        </div>
      </div>
    </div>
    <div className="bg-gray-900 py-4">
      <p className="text-center text-gray-500 text-xs">
        &copy; 2025 SoleMate. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
