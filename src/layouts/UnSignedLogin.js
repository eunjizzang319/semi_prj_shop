import React from "react";
import { Link } from "react-router-dom";

const UnSignedLogin = () => {
  return (
    <div>
      <div>
        <Link
          to="/login"
          className="text-gray-200 font-medium hover:text-white"
        >
          로그인
        </Link>
        <br />
        <Link to="/join" className="text-gray-200 font-medium hover:text-white">
          회원가입
        </Link>
      </div>
    </div>
  );
};

export default UnSignedLogin;
