import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    env: {
        // BACKEND_BASE_URL: process.env.NODE_ENV === 'production' 
        // ? 'https://vercel.com/cherrylcallistacs-projects/final-exam' // Nilai untuk Production
        // : 'http://localhost:3000',      // Nilai Default (Development)
        API_URL: "https://course.summitglobal.id/products"
    },
};

export default nextConfig;
