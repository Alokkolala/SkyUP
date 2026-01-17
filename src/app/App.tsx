import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import "../styles/fonts.css";
import { SkyProvider } from "@/app/context/SkyContext";
import { LangProvider } from "@/app/context/LangContext";
import MainLayout from "@/app/components/MainLayout";

export default function App() {
  return (
    <Router>
      <LangProvider>
        <SkyProvider>
          <MainLayout />
        </SkyProvider>
      </LangProvider>
    </Router>
  );
}