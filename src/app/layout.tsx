import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chat from "./components/Common/Chat";
import I18nProvider from "./components/Common/I18nProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Travio | Explore the World",
  description: "Your gateway to unforgettable travel experiences.",
  icons: { icon: "/travio-mark.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <I18nProvider>
          <Navbar />
          <main className="pt-[70px]">{children}</main>
          <Footer />
          <Chat />
        </I18nProvider>
      </body>
    </html>
  );
}
