import { StoreProvider } from "@/providers/StoreProvider";
import QueryProvider from "@/providers/QueryProvider";
import "./globals.css";
import AuthSessionHandler from "@/features/auth/components/AuthSessionHandler";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: 'SmartParking',
    template: '%s | SmartParking',
  },
  description: 'A smart parking management system.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className=" h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <StoreProvider>
          <QueryProvider>
            <AuthSessionHandler />

            {children}

            <Toaster position="bottom-center" />  
          </QueryProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
