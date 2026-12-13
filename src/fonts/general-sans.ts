import localFont from "next/font/local";

// General Sans (Indian Type Foundry / Fontshare), ITF Free Font License, ver LICENSE-GeneralSans.txt
export const generalSans = localFont({
  src: [
    { path: "./GeneralSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
});
