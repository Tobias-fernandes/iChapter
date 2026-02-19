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
import { INavGroup } from "../@types";
import { usePathname } from "next/navigation";

const NavGroup = ({ label, items, ...props }: INavGroup) => {
  const pathname = usePathname();

  return (
    <SidebarGroup {...props}>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}

      <SidebarGroupContent>
        <SidebarMenu>
          {items.map(({ title, url, icon: Icon }, index) => {
            const isActive = pathname === url;
            return (
              <SidebarMenuItem key={index}>
                <SidebarMenuButton asChild isActive={isActive}>
                  <Link href={url as Route}>
                    {Icon && <Icon />}
                    <span>{title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

const SidebarContentComponent = ({
  mainGroups,
  bottomGroups,
}: {
  mainGroups: INavGroup[];
  bottomGroups: INavGroup[];
}) => {
  return (
    <SidebarContent className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        {mainGroups.map((group, index) => (
          <NavGroup
            key={index}
            label={group.label}
            items={group.items}
            className={group.className}
          />
        ))}
      </div>

      <div className="border-t pt-2">
        {bottomGroups.map((group, index) => (
          <NavGroup
            key={index}
            label={group.label}
            items={group.items}
            className={group.className}
          />
        ))}
      </div>
    </SidebarContent>
  );
};

export default SidebarContentComponent;
