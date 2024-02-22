"use client";

import Link from "next/link";
import { useState } from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav>
      <div className="text-slate-50 dark:text-slate-100 md:hidden ">
        <button onClick={toggleMenu}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
          <span className="burger-icon"></span>
        </button>
      </div>

      <ul
        className={`text-lg uppercase text-slate-100 dark:text-gray-300 md:gap-3 md:text-sm lg:gap-6 lg:text-xl ${
          isOpen ? "flex flex-col" : "hidden"
        } md:flex md:flex-row`}
      >
        <li>
          <Link href="/posts">Trabajos Prácticos</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
