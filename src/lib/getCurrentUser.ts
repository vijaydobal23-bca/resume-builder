import { cookies } from "next/headers";
import { verifyToken } from "./jwt";
import { JWTPayload } from "@/types/user.types";

export async function getCurrentUser() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Token not found");
  }

  const decode = verifyToken(token) as JWTPayload;

  if (!decode) {
    throw new Error("Unauthorized");
  }

  return decode.userId;
}