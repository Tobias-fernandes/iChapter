"use client";

import { useState } from "react";

import { SidebarFooter } from "@/components/ui/sidebar";
import { SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signOut } from "@/features/auth/actions/sign-out";
import { CircleSlash } from "lucide-react";

const SidebarFooterComponent = () => {
  const router = useRouter();

  const [isLeaving, setIsLeaving] = useState<boolean>(false);

  const handleSignOut = async () => {
    try {
      setIsLeaving(true);

      const { error } = await signOut();

      if (error) {
        throw new Error(error);
      }

      toast.success("Desconectado com sucesso.");

      router.push("/sign-in");
    } catch (error) {
      toast.error(
        `Erro ao desconectar-se: ${
          error instanceof Error ? error.message : "Tente novamente."
        }`,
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
            disabled={isLeaving}
          >
            {!isLeaving && "Sair"}
            {isLeaving && (
              <>
                <CircleSlash className="animate-spin" />
                <span className="ml-2">Desconectando...</span>
              </>
            )}
          </Button>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
};

export default SidebarFooterComponent;
