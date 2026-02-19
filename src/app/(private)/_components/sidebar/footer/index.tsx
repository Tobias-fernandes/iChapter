"use client";

import { useState } from "react";

import { SidebarFooter } from "@/components/ui/sidebar";
import { SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

const SidebarFooterComponent = () => {
  const router = useRouter();

  const [isLeaving, setIsLeaving] = useState<boolean>(false);

  // Function to handle sign out
  const handleSignOut = async () => {
    // Simulate sign out process
    try {
      // Simulate API call to sign out
      setIsLeaving(true);

      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate delay

      // On success
      toast.success("Desconectado com sucesso.");
      router.push("/");
    } catch (error) {
      // On error
      toast.error(
        `Erro ao desconectar-se: ${error instanceof Error ? error.message : "Tente novamente."}`,
      );
    } finally {
      setIsLeaving(false);
    }
  };
  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <Button
            onClick={handleSignOut}
            variant={"destructive"}
            className="w-full"
          >
            {!isLeaving && "Sair"}
            {isLeaving && "Desconectando..."}
          </Button>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
};

export default SidebarFooterComponent;
