"use server";

export async function GetUserCount(): Promise<number> {
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/user/user-count");
  const data = await res.json();

  return data;
}
