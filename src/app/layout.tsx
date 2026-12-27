import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Love Note | Happy Birthday",
  description: "A little birthday love note for the person who makes every day feel special.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
