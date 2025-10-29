"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/header";

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDashboardRoute = pathname?.startsWith("/dashboard");

  if (isDashboardRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative">{children}</main>
    </div>
  );
}
