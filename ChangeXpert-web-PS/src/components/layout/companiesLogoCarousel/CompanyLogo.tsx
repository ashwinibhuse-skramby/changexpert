'use client';

import React from 'react';
import { motion } from 'framer-motion';
import LogoCarousel from './LogoCarousel';
import appWrite from "../../../../public/appwrite-logo.png";
import ecoBillz from "../../../../public/ecoBillzlogo-dark.svg";
import cashFree from "../../../../public/movefastlogo.png";
import winZera from "../../../../public/winZera-logo.png";
import dunZo from "../../../../public/dunzo-logo.png";
import uber from "../../../../public/uber-logo.png";
import myntra from "../../../../public/Myntra-Logo.png";
import zomato from "../../../../public/zomato-logo.png";

const demoLogos = [
  { id: 1, name: "Dub", src: "https://www.prismui.tech/logo/dub.svg" },
  { id: 2, name: "Supabase", src: "https://www.prismui.tech/logo/supabase.svg" },
  { id: 3, name: "CashFree", src: cashFree },
  { id: 4, name: "Vercel", src: "https://www.prismui.tech/logo/vercel.svg" },
  { id: 5, name: "Resend", src: "https://www.prismui.tech/logo/resend.svg" },
  { id: 6, name: "Appwrite", src: appWrite  },
  { id: 7, name: "EcoBillz", src: ecoBillz },
  { id: 8, name: "WinZera", src: winZera },
  { id: 9, name: "DunZo", src: dunZo },
  { id: 10, name: "Uber", src: uber },
  { id: 11, name: "Myntra", src: myntra },
  { id: 12, name: "Zomato", src: zomato }
];

// Split into 2 independent carousels
const splitLogos = (logos: any[]) => {
  const half = Math.ceil(logos.length / 2);
  return [logos.slice(0, half), logos.slice(half)];
};

const CompanyLogo = () => {
  const [logosA, logosB] = splitLogos(demoLogos);

  return (
    <div className="container rounded-4 py-4" style={{ height: '340px' }}>
      <div className="text-center mb-5">
        <motion.p
          className="text-muted text-uppercase fs-6 fw-medium pt-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Trusted by the Best
        </motion.p>

        <motion.h2
          className="fw-bold display-4 gradient-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Where innovation meets trust
        </motion.h2>
      </div>

      {/* Two parallel logo carousels */}
      <div className="row justify-content-center gy-4">
        <div className="col-6 col-md-3">
          <LogoCarousel logos={logosA} delay={2000} />
        </div>
        <div className="col-6 col-md-3">
          <LogoCarousel logos={logosB} delay={2500} />
        </div>
      </div>
    </div>
  );
};

export default CompanyLogo;