import { Book } from "@/lib/db";
import { requestGetAllBooks } from "../apis/book.api";

export default async function BookList() {
  const data = await requestGetAllBooks();

  if (data.length === 0) return <div>No data list</div>;

  return (
    <div className="mt-20">
      {data.map((item: Book) => (
        <div key={item.id}>
          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}
