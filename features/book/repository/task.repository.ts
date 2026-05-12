import data from "../../../lib/db.json";

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  description: string;
  category: string;
  tags: string[];
  isFeatured: boolean;
  isBestseller: boolean;
  publishedAt: string;
  pages: number;
  isbn: string;
  publisher: string;
}

const books: Book[] = data.books as Book[];
const categories: Category[] = data.categories as Category[];

export function getAllBooks(): Book[] {
  return books;
}

export function getBookById(id: string): Book | undefined {
  return books.find((b) => b.id === id);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getBooksByCategory(categoryId: string): Book[] {
  return books.filter((b) => b.category === categoryId);
}

export function getFeaturedBooks(): Book[] {
  return books.filter((b) => b.isFeatured);
}

export function getBestsellers(): Book[] {
  return books.filter((b) => b.isBestseller);
}

export function getRelatedBooks(bookId: string, limit = 4): Book[] {
  const book = getBookById(bookId);
  if (!book) return [];
  return books
    .filter((b) => b.category === book.category && b.id !== bookId)
    .slice(0, limit);
}

export function searchBooks(query: string): Book[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return books.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.tags.some((t) => t.toLowerCase().includes(q)) ||
      b.description.toLowerCase().includes(q),
  );
}

export function getBookCount(categoryId: string): number {
  return books.filter((b) => b.category === categoryId).length;
}

const log = [
  { id: "1", count: 5 }, //còn
  { id: "2", count: 0 }, //hết
];

export function getCountById(userId: string): number | boolean {
  const user = log.find((item) => item.id === userId);

  if (!user) return false;

  return user.count;
}

export function getUser() {
  return {
    id: "1",
    name: "ádhasgd",
    tier: "free",
  };
}
