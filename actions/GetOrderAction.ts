"use server";

export interface OrderTrend {
  data: OrderTrendData[];
}

export interface OrderTrendData {
  date: Date;
  completed: number;
  pending: number;
  cancelled: number;
}

export async function GetOrderTrend(period: string): Promise<OrderTrend> {
  const res = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/order/order-trend?period=" + period
  );
  const data = await res.json();

  return data;
}

export async function GetOrderCount(): Promise<number> {
  const res = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/order/order-count"
  );
  const data = await res.json();

  return data;
}

export async function GetTotalRevenue(): Promise<number> {
  const res = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/order/total-revenue"
  );
  const data = await res.json();

  return data;
}
