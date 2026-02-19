import { LucideIcon } from "lucide-react";
import { ComponentProps, ComponentPropsWithoutRef } from "react";
import { Sidebar } from "@/components/ui/sidebar";
import { SidebarGroup } from "@/components/ui/sidebar";

interface IDataMocks {
  user: {
    name: string;
    avatar: string;
    email: string;
    position: string;
  };

  mainNavGroups: INavGroup[];
  bottomNavGroups: INavGroup[];
}

interface INavItem {
  title: string;
  url: string;
  icon?: LucideIcon;
}

interface INavGroupData {
  label?: string;
  items: INavItem[];
  className?: string;
}

interface IAppSidebar extends ComponentProps<typeof Sidebar> {
  pathName?: string;
}

interface ISidebarContentComponent {
  data: INavGroupData[];
}

interface INavGroup extends ComponentPropsWithoutRef<typeof SidebarGroup> {
  label?: string;
  items: INavItem[];
}

export type {
  IDataMocks,
  INavItem,
  INavGroupData,
  IAppSidebar,
  ISidebarContentComponent,
  INavGroup,
};
