"use client";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();

  if (pathname === "/welcome") return null;

  return (
    <header className="absolute top-4 right-4">
      <Button
        className="absolute top-5 right-5 rounded-full p-2"
        asChild
        variant={"outline"}
        size={"icon-lg"}
      >
        <Link href={"/"} className="absolute top-5 right-5 rounded-full p-2">
          <X />
        </Link>
      </Button>
    </header>
  );
};

export default Header;
