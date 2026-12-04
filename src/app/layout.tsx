import { StoreProvider } from "@/providers/StoreProvider";
import QueryProvider from "@/providers/QueryProvider";
import "./globals.css";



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
            {children}
          </QueryProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
