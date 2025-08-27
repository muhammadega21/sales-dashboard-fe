"use client";

import { GetOrderTrend } from "@/actions/GetOrderAction";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useQuery } from "@tanstack/react-query";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import StaticRangeFilter from "./statisticRangeFilter";
import { useSearchParams } from "next/navigation";

const chartConfig = {
  date: {
    label: "Date",
  },
  complete: {
    label: "Completed",
  },
  pending: {
    label: "Pending",
  },
  cancelled: {
    label: "Canceled",
  },
} satisfies ChartConfig;

export const OrderTrendChart = () => {
  const period = useSearchParams().get("period") ?? "7";
  const { data, isLoading } = useQuery({
    queryKey: ["order-trend", period],
    queryFn: async () => await GetOrderTrend(period),
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Order Trend</CardTitle>
          <StaticRangeFilter />
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={data?.data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="completed"
              type="natural"
              fill="var(--color-green-400)"
              // stackId="a"
            />
            <Area
              dataKey="pending"
              type="natural"
              fill="var(--color-amber-300)"
              // stackId="a"
            />
            <Area
              dataKey="canceled"
              type="natural"
              fill="var(--color-rose-300)"
              // stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
