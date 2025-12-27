import { useState } from "react";
import "./App.css";
import Assignments from "./Assignment";
import { Routes, Route } from "react-router-dom";

import AttemptAssignment from "./AttemptAssignment";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Assignments />} />
      <Route path="/attempt/:id" element={<AttemptAssignment />} />
    </Routes>
  );
}

export default App;
