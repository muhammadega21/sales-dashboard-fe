"use server";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: {
    name: string;
  };
}

export async function GetProductCount(): Promise<number> {
  const res = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/product/product-count"
  );
  const data = await res.json();

  return data;
}

export async function GetProductList(): Promise<Product[]> {
  const res = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/product/product-list"
  );
  const data = await res.json();

  return data.docs;
}
