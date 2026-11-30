import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import SiteLayout from "./site/SiteLayout";
import HomePage from "./site/HomePage";
import AboutPage from "./site/AboutPage";
import ProductPage from "./site/ProductPage";
import PricingPage from "./site/Pricingpage";
import SupportPage from "./site/SupportPage";
import Signup from "./site/Signup";
import NotFound from "./site/NotFound";
import Home from "./dashboard/Home";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/dashboard/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
