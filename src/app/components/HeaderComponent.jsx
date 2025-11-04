"use client";
import { SiApple } from "react-icons/si";
import { LuSearch } from "react-icons/lu";
import { FiShoppingBag } from "react-icons/fi";

const HeaderComponent = () => {
  return (
    <header className="header-component">
      <nav className="flex h-16 items-center justify-between px-6 md:px-8 lg:px-12">
        {/* left: logo */}
        <div className="flex items-center">
          <div className="logo flex items-center">
            <SiApple className="text-white" size={28} aria-label="Apple logo" />
          </div>
        </div>

        {/* center: menu (centered) */}
        <div className="flex flex-1 justify-center">
          <ul className="hidden items-center gap-10 text-base text-white sm:flex">
            <li className="flex h-16 cursor-pointer items-center">
              Mac
            </li>
            <li className="flex h-16 cursor-pointer items-center">
              iPhone
            </li>
            <li className="flex h-16 cursor-pointer items-center">
              iPad
            </li>
            <li className="flex h-16 cursor-pointer items-center">
              iWatch
            </li>
            <li className="flex h-16 cursor-pointer items-center">
              Support
            </li>
          </ul>
        </div>

        {/* right: icons */}
        <div className="header-icons flex items-center gap-4 text-white">
          <LuSearch
            className="cursor-pointer"
            size={24}
            aria-label="Search icon"
          />
          <FiShoppingBag
            className="cursor-pointer"
            size={24}
            aria-label="Shopping bag icon"
          />
        </div>
      </nav>
    </header>
  );
};
export default HeaderComponent;
