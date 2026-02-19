"use client";

import { Button } from "@/components/ui/button";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Line } from "@/components/ui/line";
import type { Route } from "next";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

const Header: React.FC = () => {
  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2 backdrop-blur-md bg-background/70 border border-border shadow-md rounded-2xl px-6 py-3 w-[90%] max-w-7xl transition-all duration-300">
      <div className="hidden md:flex justify-between items-center">
        <Link href={"/" as Route} className="font-bold text-lg">
          iChapter
        </Link>

        <div className="flex items-center gap-4">
          <AnimatedThemeToggler variant="ghost" />

          <Button variant={"outline"} asChild>
            <Link href={"/sign-up" as Route}>Cadastrar-se</Link>
          </Button>

          <Button asChild>
            <Link href={"/sign-in" as Route}>Entrar</Link>
          </Button>
        </div>
      </div>

      <div className="md:hidden flex justify-between items-center">
        <Link href={"/" as Route} className="font-bold text-lg">
          iChapter
        </Link>

        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">
              <MenuIcon />
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="mx-auto w-full text-center max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Menu</DrawerTitle>
                <DrawerDescription></DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <Line />
                <AnimatedThemeToggler
                  variant="secondary"
                  className="border w-full"
                />
                <DrawerClose asChild>
                  <Button variant={"outline"} asChild size={"lg"}>
                    <Link href={"/sign-up" as Route}>Cadastrar-se</Link>
                  </Button>
                </DrawerClose>
                <DrawerClose asChild>
                  <Button asChild size={"lg"}>
                    <Link href={"/sign-in" as Route}>Entrar</Link>
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  );
};

export default Header;
