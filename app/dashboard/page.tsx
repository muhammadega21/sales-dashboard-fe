"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";

import data from "./data.json";
import { OrderTrendChart } from "./components/orderTrendChart";
import { useQuery } from "@tanstack/react-query";
import { GetProductList } from "@/actions/GetProductAction";

export default function Page() {
  const { data: productList } = useQuery({
    queryKey: ["docs"],
    queryFn: GetProductList,
  });

  const data = productList?.map((product) => ({
    id: product.id,
    name: product.name,
    price: "$" + product.price,
    category: product.category.name,
  }));

  console.log(productList);

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-4 lg:px-6">
                <OrderTrendChart />
                {/* <ChartAreaInteractive /> */}
              </div>
              {/* <DataTable data={data} /> */}
              <div className="px-6">
                <DataTable value={data} tableStyle={{ minWidth: "50rem" }}>
                  <Column
                    field="id"
                    header="ID"
                    sortable
                    style={{ width: "25%" }}
                  ></Column>
                  <Column
                    field="name"
                    header="Name"
                    sortable
                    style={{ width: "25%" }}
                  ></Column>
                  <Column
                    field="price"
                    header="Price"
                    sortable
                    style={{ width: "25%" }}
                  ></Column>
                  <Column
                    field="category"
                    header="Category"
                    sortable
                    style={{ width: "25%" }}
                  ></Column>
                </DataTable>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
