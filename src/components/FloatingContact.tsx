"use client";
import { usePathname } from "next/navigation";
import ContactAction from "./ContactAction";

export default function FloatingContact() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || pathname === "/iletisim") return null;
  return <ContactAction className="tid-floating" label="Bize yazın" floating />;
}
