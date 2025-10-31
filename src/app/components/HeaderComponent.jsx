"use client";
import { SiApple } from "react-icons/si";
import { LuSearch } from "react-icons/lu";
import { FiShoppingBag } from "react-icons/fi";

const HeaderComponent = () => {
  return (
    <header className="header-component">
      <nav>
        <ul>
          <div className="logo">
            <SiApple size={28} color="#ffffff" aria-label="Apple logo" />
          </div>
          <li>Mac</li>
          <li>iphone</li>
          <li>ipad</li>
          <li>iwatch</li>
          <li>Support</li>
          <div className="header-icons">
            <LuSearch size={24} color="#ffffff" aria-label="Search icon" />
            <FiShoppingBag size={24} color="#ffffff" aria-label="Shopping bag icon" />
          </div>
        </ul>
      </nav>
    </header>
  );
};
export default HeaderComponent;
