import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Crown } from "lucide-react";
import { FormatText } from "@/shared/lib/format";

// Fake data
const dataMocks = {
  name: "Tobias",
  email: "tobias@gmail.com",
  avatar: undefined,
  position: "Mestre Conselheiro Regional",
};

const UserCard = () => {
  return (
    <div className="p-4 border-b">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src={dataMocks.avatar} />
          <AvatarFallback className="bg-primary/10 text-primary font-medium">
            {dataMocks.name.charAt(0).toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="flex-1 min-w-0">
            <p className="ml-1.5 text-sm font-medium truncate">
              {dataMocks.name || "Usuário"}
            </p>
          </div>
          <Badge variant={"outline"} className="text-xs">
            {FormatText(dataMocks.position, 30)}
          </Badge>
        </div>
      </div>
    </div>
  );
};

const TitleCard = () => {
  return (
    <div className="flex items-center gap-3 px-6 py-4">
      <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center">
        <Crown className="h-6 w-6 text-primary" />
      </div>
      <div>
        <h1 className="text-xl font-bold tracking-tight">iChapter</h1>
        <p className="text-xs text-muted-foreground">
          Sistema de gestão de capitulos
        </p>
      </div>
    </div>
  );
};

const SidebarHeaderComponent = () => {
  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <TitleCard />
          </SidebarMenuButton>

          <Separator className="my-2" />

          <UserCard />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
};

export default SidebarHeaderComponent;
