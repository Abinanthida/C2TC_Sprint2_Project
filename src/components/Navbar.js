import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Customer Services</h2>
      <ul>
        <li><a href="/">Customers</a></li>
        <li><a href="/add">Add Customer</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
