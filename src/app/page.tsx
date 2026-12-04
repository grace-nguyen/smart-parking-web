'use client';

import Sidebar from "@/components/layout/Sidebar";
import LoginPage from "./(auth)/login/page";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div>
        <Sidebar />
        <Navbar />
        <LoginPage />
    </div>
  );
}
