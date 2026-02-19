import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Route } from "next";
import { ComponentPropsWithoutRef } from "react";

type NavItem = {
  title: string;
  url: string;
  icon?: LucideIcon;
};

interface SidebarContentComponentProps {
  mainData: NavItem[];
  secondaryData: NavItem[];
}

interface NavGroupProps extends ComponentPropsWithoutRef<typeof SidebarGroup> {
  label?: string;
  items: NavItem[];
}

const NavGroup = ({ label, items, ...props }: NavGroupProps) => {
  return (
    <SidebarGroup {...props}>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}

      <SidebarGroupContent>
        <SidebarMenu>
          {items.map(({ title, url, icon: Icon }) => (
            <SidebarMenuItem key={title}>
              <SidebarMenuButton asChild>
                <Link href={url as Route}>
                  {Icon && <Icon />}
                  <span>{title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

const SidebarContentComponent = ({
  mainData,
  secondaryData,
}: SidebarContentComponentProps) => {
  return (
    <SidebarContent>
      <NavGroup label="Menu" items={mainData} />
      <NavGroup items={secondaryData} className="mt-auto" />
    </SidebarContent>
  );
};

export default SidebarContentComponent;
