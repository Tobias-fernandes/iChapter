import { ComponentProps } from "react";
import { Home, Settings, Bell, BookOpen, LucideIcon, ShieldCheck } from "lucide-react";

import { Sidebar } from "@/components/ui/sidebar";

import SidebarHeaderComponent from "./header";
import SidebarFooterComponent from "./footer";
import SidebarContentComponent from "./content";
import { Separator } from "@/components/ui/separator";

interface IDataMocks {
  user: {
    name: string;
    avatar: string;
    email: string;
    position: string;
  };

  navMain: {
    title: string;
    url: string;
    icon?: LucideIcon;
  }[];

  NavSecondary: {
    title: string;
    url: string;
    icon?: LucideIcon;
  }[];
}

// Fake API data, replace with real API call
const dataMocks: IDataMocks = {
  user: {
    name: "ERROR",
    avatar: "",
    email: "",
    position: "mestre conselheiro",
  },

  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: Home,
    },
    {
      title: "Ritualística",
      url: "/ritualistic",
      icon: BookOpen,
    },
  ],

  NavSecondary: [
    {
      title: "Notificações",
      url: "/admin/notifications",
      icon: Bell,
    },
    {
      title: "Minha regularização",
      url: "/admin/my-regularization",
      icon: ShieldCheck,
    },
    {
      title: "Configurações",
      url: "/admin/settings",
      icon: Settings,
    },
  ],
};

interface IAppSidebar extends ComponentProps<typeof Sidebar> {
  pathName?: string;
}

const AppSidebar: React.FC<IAppSidebar> = async ({ ...props }) => {
  return (
    <Sidebar {...props}>
      <SidebarHeaderComponent />

      <SidebarContentComponent
        mainData={dataMocks.navMain}
        secondaryData={dataMocks.NavSecondary}
      />

      <Separator className="my-2" />

      <SidebarFooterComponent />
    </Sidebar>
  );
};

export default AppSidebar;
