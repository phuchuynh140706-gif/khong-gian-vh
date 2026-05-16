// src/app/khong-gian-van-hoa-hcm/tac-pham/[slug]/doc/page.tsx
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books } from "../../../../../data/books"; 

// Cũng áp dụng async/await tương tự trang trên
export default async function BookReaderPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const book = books.find(b => b.slug === resolvedParams.slug);

  if (!book) return notFound();

  return (
    <div className="min-h-screen bg-[#E5E7EB] flex flex-col">
      <div className="bg-red-700 p-4 shadow-md flex items-center justify-between z-10 shrink-0">
        <Link href={`/khong-gian-van-hoa-hcm/tac-pham/${book.slug}`}>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-800 rounded-md text-white font-bold hover:bg-red-900 transition-all text-sm border border-red-600">
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>
        </Link>
        <h1 className="text-white font-bold uppercase tracking-wider text-sm md:text-base truncate px-4">
          {book.title}
        </h1>
        <div className="w-24"></div>
      </div>

      <div className="flex-1 w-full relative">
        <iframe 
          src={`${book.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`} 
          className="w-full h-full border-none absolute inset-0"
          title={`Đọc sách ${book.title}`}
        />
      </div>
    </div>
  );
}