import { api } from "./api-client";
import { cookies } from "next/headers";

interface GetProfileResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export async function getProfile() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  return api
    .get("profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .json<GetProfileResponse>();
}
