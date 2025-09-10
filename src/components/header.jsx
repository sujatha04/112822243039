import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <h1 className="logo"><Link to="/">Afford Demo</Link></h1>
        <nav>
          <ul className="nav">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/items">Items</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}