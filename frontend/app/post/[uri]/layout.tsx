import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function PostsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <section className={inter.className}>{children}</section>;
}
