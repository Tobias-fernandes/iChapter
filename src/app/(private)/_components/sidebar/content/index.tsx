import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import Link from "next/link";
import { Route } from "next";
import { INavGroup, ISidebarContentComponent } from "../@types";

const NavGroup = ({ label, items, ...props }: INavGroup) => {
  return (
    <SidebarGroup {...props}>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}

      <SidebarGroupContent>
        <SidebarMenu>
          {items.map(({ title, url, icon: Icon }, index) => (
            <SidebarMenuItem key={index}>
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

const SidebarContentComponent = ({ data }: ISidebarContentComponent) => {
  return (
    <SidebarContent>
      {data.map((group, index) => (
        <NavGroup
          key={index}
          label={group.label}
          items={group.items}
          className={group.className}
        />
      ))}
    </SidebarContent>
  );
};

export default SidebarContentComponent;
