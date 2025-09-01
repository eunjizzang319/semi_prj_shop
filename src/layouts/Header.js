<<<<<<< HEAD
import React from 'react';
import { Link } from 'react-router-dom';
=======
import React from "react";
import { Link } from "react-router-dom";
import SignedLogin from "./SignedLogin";
import UnSignedLogin from "./UnSignedLogin";
>>>>>>> 6752ff4 (250901 PM05:23)

const Header = () => {
  return (
    <div>
      {/* 상단 헤더 */}
      <div className="flex justify-between items-center px-8 py-4 bg-black text-white border-b border-gray-800 shadow-sm">
        <Link to="/" className="text-2xl font-bold">
          SEMIP
        </Link>

        {/* 상단 메뉴 */}
        <div className="space-x-4">
          {sessionStorage.getItem("authUser") ? (
            <SignedLogin />
          ) : (
            <UnSignedLogin />
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
