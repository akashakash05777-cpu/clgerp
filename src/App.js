import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import Admissions from "./components/Admissions";
import FeeCollection from "./components/FeeCollection";
import HostelAllocation from "./components/HostelAllocation";
import ExaminationRecords from "./components/ExaminationRecords";
import Notifications from "./components/Notifications";
import Settings from "./components/Settings";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/fees" element={<FeeCollection />} />
            <Route path="/hostel" element={<HostelAllocation />} />
            <Route path="/exams" element={<ExaminationRecords />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  );
}

export default App;