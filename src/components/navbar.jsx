import React from "react";
import "./../App.css";

export default function Navbar({ setPage }) {
  return (
    <div className="navbar">
      <button onClick={() => setPage("exp31")}>Experiment 3.1</button>
      <button onClick={() => setPage("exp32")}>Experiment 3.2</button>
      <button onClick={() => setPage("exp33")}>Experiment 3.3</button>
    </div>
  );
}