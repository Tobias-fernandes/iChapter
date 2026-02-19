import SidebarLayout from "@/components/layout/sidebarLayout";
import { ReactNode } from "react";
import { SiteHeader } from "./_components/pageHeader";

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      <SidebarLayout>
        <SiteHeader />

        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">{children}</div>
            </div>
          </div>
        </div>
      </SidebarLayout>
    </>
  );
}
