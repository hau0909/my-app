import { handdleGetAllBook } from "@/features/book/controller/task.controller";
import { verifyUser } from "@/features/book/middleware/book.middleware";

export async function GET() {
  //middleware
  verifyUser();

  // controller
  return handdleGetAllBook();
}
