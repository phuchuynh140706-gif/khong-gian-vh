// src/app/khong-gian-van-hoa-hcm/cam-nghi/page.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Edit3, Globe, ArrowRight, PlayCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { youthArticles } from "../../../data/youth";

export default function YouthPage() {
  return (
    <div className="relative min-h-screen bg-[#F8F9FA] font-sans pb-24">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <Image src="/images/nen.jpg" alt="Nền" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-white/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        
        {/* Nút quay lại */}
        <Link href="/khong-gian-van-hoa-hcm">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-200 rounded-full shadow-sm text-gray-700 font-bold hover:bg-gray-50 hover:text-red-600 transition-all mb-8">
            <ArrowLeft className="w-4 h-4" /> Về Không gian văn hóa
          </button>
        </Link>

        {/* TIÊU ĐỀ */}
        <div className="mb-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
            className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight"
          >
            Bác Hồ với <span className="text-red-600">Thanh niên</span>
          </motion.h1>
          <p className="text-gray-500 mt-3 text-lg max-w-2xl">
            Sưu tầm các bài viết, lời dạy, hình ảnh và infographic về tình cảm, sự kỳ vọng của Chủ tịch Hồ Chí Minh dành cho thế hệ trẻ.
          </p>
        </div>

        {/* CALL TO ACTION */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] rounded-[2rem] p-8 md:p-12 shadow-xl shadow-blue-500/20 mb-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center justify-center md:justify-start gap-3 mb-3">
              <Edit3 className="w-8 h-8 text-blue-200" /> Bác Hồ với Thanh Niên
            </h2>
            <p className="text-blue-100 text-base md:text-lg max-w-xl">
              Viết cảm nhận, chia sẻ suy nghĩ và quyết tâm học tập làm theo lời Bác của chính bạn tại Trường Đại học UMT.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button 
              onClick={() => alert("Tính năng gửi cảm nghĩ sẽ sớm được ra mắt!")}
              className="px-8 py-4 bg-white text-[#1D4ED8] font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Gửi cảm nghĩ ngay
            </button>
          </div>
        </motion.div>

        {/* LƯỚI BÀI VIẾT - TẤT CẢ ĐỀU TRỎ RA NGOÀI */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {youthArticles.map((article, index) => (
            <a 
              key={article.slug} 
              href={article.externalLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block h-full outline-none"
            >
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 flex flex-col h-full relative"
              >
                {/* Khu vực Ảnh bìa */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image 
                    src={article.image} 
                    alt={article.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                  />
                  
                  {/* Icon Play cho bài Video */}
                  {article.type === "Video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-all">
                      <PlayCircle className="w-16 h-16 text-white drop-shadow-lg opacity-90 group-hover:scale-110 transition-transform" />
                    </div>
                  )}

                  {/* Tag phân loại */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black tracking-wider text-red-600 uppercase shadow-sm">
                    {article.type}
                  </div>
                </div>

                {/* Khu vực Nội dung */}
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs font-bold text-gray-400 mb-4 uppercase tracking-wider">
                    <span>{article.date}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                    <span className="flex items-center gap-1 text-blue-600"><Globe className="w-3.5 h-3.5" /> {article.sourceName}</span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center text-blue-600 font-bold text-sm group-hover:gap-2 transition-all">
                    {article.type === "Video" ? "Xem Video gốc" : "Đọc bài gốc"} 
                    <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}