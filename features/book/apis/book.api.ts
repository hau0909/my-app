import { fetcher } from "@/lib/fetcher";

export async function requestGetAllBooks() {
  const result = await fetcher("/api/books", {
    method: "GET",
  });

  return result;
}
