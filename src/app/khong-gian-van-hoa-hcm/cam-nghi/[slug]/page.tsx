// src/app/khong-gian-van-hoa-hcm/cam-nghi/[slug]/page.tsx
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { youthArticles } from "../../../../data/youth";

export default async function YouthArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = youthArticles.find(a => a.slug === resolvedParams.slug);

  if (!article) return notFound();

  return (
    <div className="min-h-screen bg-white font-sans pb-24">
      
      {/* Nút quay lại */}
      <div className="absolute top-6 left-6 z-20">
        <Link href="/khong-gian-van-hoa-hcm/cam-nghi">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-md rounded-full shadow-lg text-gray-800 font-bold hover:bg-white hover:text-red-600 transition-all">
            <ArrowLeft className="w-4 h-4" /> Trở về
          </button>
        </Link>
      </div>

      {/* HEADER BÀI VIẾT */}
      <div className="relative w-full h-[50vh] md:h-[60vh] bg-gray-900">
        <Image 
          src={article.image} 
          alt={article.title} 
          fill 
          className="object-cover opacity-60" 
          priority 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full px-6 pb-12 md:pb-16">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-red-600 text-white text-sm font-black tracking-widest uppercase rounded-full mb-6 shadow-md">
              {article.type}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm font-medium">
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {article.date}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {article.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* NỘI DUNG BÀI VIẾT */}
      <div className="max-w-3xl mx-auto px-6 pt-12 md:pt-16">
        <div className="prose prose-lg md:prose-xl prose-red max-w-none text-gray-800 leading-loose text-justify whitespace-pre-wrap">
          <p className="first-letter:text-7xl first-letter:font-black first-letter:text-red-600 first-letter:mr-3 first-letter:float-left">
            {article.content.trim()}
          </p>
        </div>

        {/* KHU VỰC HIỂN THỊ 5 BỨC ẢNH (Nếu có) */}
        {article.gallery && article.gallery.length > 0 && (
          <div className="mt-12 space-y-8">
            {article.gallery.map((imgUrl, index) => (
              <div key={index} className="relative w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                <img 
                  src={imgUrl} 
                  alt={`Hình ảnh minh họa ${index + 1}`} 
                  className="w-full h-auto object-contain"
                />
              </div>
            ))}
          </div>
        )}

        {/* Dòng kết thúc bài */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex items-center justify-between text-gray-400 text-sm font-medium">
          <span>Hết bài viết.</span>
          <span>Không gian văn hóa Hồ Chí Minh - UMT</span>
        </div>
      </div>

    </div>
  );
}