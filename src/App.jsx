import React, { useState } from "react";
import Navbar from "./components/navbar";
import Experiment31 from "./pages/Experiment31";
import Experiment32 from "./pages/Experiment32";
import Experiment33 from "./pages/Experiment33";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("exp31");

  return (
    <>
      <Navbar setPage={setPage} />

      <div className="container">
        {page === "exp31" && <Experiment31 />}
        {page === "exp32" && <Experiment32 />}
        {page === "exp33" && <Experiment33 />}
      </div>
    </>
  );
}