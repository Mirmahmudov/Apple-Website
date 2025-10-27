import React from "react";
import { navLinks } from "../constants";

const NavBar = () => {
  return (
    <header>
      <nav>
        <img src="/imgs/logo.svg" alt="apple logo" />
        <ul>
          {navLinks.map((item) => {
            return (
              <li key={item.label}>
                <a href={item.label}>{item.label}</a>
              </li>
            );
          })}
        </ul>
        <div className="flex-center gap-3">
          <button>
            <img src="/imgs/search.svg" alt="Search" />
          </button>
          <button>
            <img src="/imgs/cart.svg" alt="Cart" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
