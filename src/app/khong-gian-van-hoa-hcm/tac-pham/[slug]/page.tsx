// src/app/khong-gian-van-hoa-hcm/tac-pham/[slug]/page.tsx
import { ArrowLeft, BookOpen, Download } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books } from "../../../../data/books"; 

// 1. Thêm 'async' và bọc kiểu Promise cho params
export default async function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  // 2. Thêm 'await' để đợi đọc đường dẫn xong
  const resolvedParams = await params;
  const book = books.find(b => b.slug === resolvedParams.slug);

  if (!book) return notFound();

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-24 pt-12">
      <div className="max-w-5xl mx-auto px-6">
        
        <Link href="/khong-gian-van-hoa-hcm/tac-pham">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-red-700 rounded-lg shadow-sm text-white font-bold hover:bg-red-800 transition-all mb-8">
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>
        </Link>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 flex flex-col md:flex-row gap-10">
          
          <div className="w-full md:w-1/3 shrink-0">
            <div className="border border-gray-200 p-2 shadow-sm bg-white">
              <img src={book.cover} alt={book.title} className="w-full h-auto object-cover" />
            </div>
          </div>

          <div className="w-full md:w-2/3 flex flex-col">
            <h1 className="text-2xl md:text-3xl font-black text-gray-800 mb-6 uppercase leading-snug">
              {book.title}
            </h1>
            
            <div className="space-y-4 border-t border-b border-gray-100 py-6 mb-8 text-gray-700">
              <p className="flex items-start gap-2">
                <span className="font-bold min-w-[120px]">Tác giả:</span> 
                <span>{book.author}</span>
              </p>
              <p className="flex items-start gap-2 border-t border-dashed border-gray-200 pt-4">
                <span className="font-bold min-w-[120px]">Nhà xuất bản:</span> 
                <span>{book.publisher}</span>
              </p>
              <p className="flex items-start gap-2 border-t border-dashed border-gray-200 pt-4">
                <span className="font-bold min-w-[120px]">Năm xuất bản:</span> 
                <span>{book.year}</span>
              </p>
              <p className="flex items-start gap-2 border-t border-dashed border-gray-200 pt-4">
                <span className="font-bold min-w-[120px]">Đã xem:</span> 
                <span>{book.views} lượt xem</span>
              </p>
            </div>

            <div className="flex gap-4">
              <Link href={`/khong-gian-van-hoa-hcm/tac-pham/${book.slug}/doc`} className="block">
                <button className="flex items-center gap-2 px-8 py-3 bg-[#B91C1C] text-white rounded-lg font-bold hover:bg-red-900 transition-colors shadow-sm">
                  <BookOpen className="w-5 h-5" /> Xem sách
                </button>
              </Link>
              
              <a href={book.pdfUrl} download className="block">
                <button className="flex items-center gap-2 px-8 py-3 bg-white text-red-700 border border-red-700 rounded-lg font-bold hover:bg-red-50 transition-colors shadow-sm">
                  <Download className="w-5 h-5" /> Tải về
                </button>
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}