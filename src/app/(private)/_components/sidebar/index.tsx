"use client";

import {
  Home,
  Settings,
  Bell,
  BookOpen,
  ShieldCheck,
  Calendar,
  CircleDollarSign,
  Users,
  CalendarArrowUp,
} from "lucide-react";

import { Sidebar } from "@/components/ui/sidebar";

import SidebarHeaderComponent from "./header";
import SidebarFooterComponent from "./footer";
import SidebarContentComponent from "./content";
import { Separator } from "@/components/ui/separator";
import { IAppSidebar, IDataMocks } from "./@types";

// Fake API data, replace with real API call
const dataMocks: IDataMocks = {
  user: {
    name: "ERROR",
    avatar: "",
    email: "",
    position: "mestre conselheiro",
  },

  mainNavGroups: [
    {
      label: "Menu",
      items: [
        { title: "Dashboard", url: "/dashboard", icon: Home },
        { title: "Ritualística", url: "/ritualistic", icon: BookOpen },
      ],
    },
    {
      label: "Meu Capítulo",
      items: [
        { title: "Membros", url: "/members", icon: Users },
        { title: "Calendário", url: "/calendar", icon: Calendar },
        { title: "Tesouraria", url: "/treasury", icon: CircleDollarSign },
      ],
    },
    {
      label: "GCE e GE",
      items: [
        { title: "Calendário", url: "/state-council", icon: CalendarArrowUp },
      ],
    },
  ],

  bottomNavGroups: [
    {
      items: [
        { title: "Notificações", url: "/notifications", icon: Bell },
        {
          title: "Minha regularização",
          url: "/regularization",
          icon: ShieldCheck,
        },
        { title: "Configurações", url: "/settings", icon: Settings },
      ],
    },
  ],
};

const AppSidebar: React.FC<IAppSidebar> = ({ ...props }) => {
  return (
    <Sidebar {...props}>
      <SidebarHeaderComponent />

      <SidebarContentComponent
        mainGroups={dataMocks.mainNavGroups}
        bottomGroups={dataMocks.bottomNavGroups}
      />

      <Separator className="my-2" />

      <SidebarFooterComponent />
    </Sidebar>
  );
};

export default AppSidebar;
