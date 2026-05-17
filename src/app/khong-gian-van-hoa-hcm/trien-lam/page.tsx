// src/app/khong-gian-van-hoa-hcm/trien-lam/page.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Info } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { artworks } from "../../../data/exhibition";

export default function TrienLamPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans pb-24 overflow-hidden selection:bg-red-600 selection:text-white">
      
      {/* Background Pattern mờ */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.15]">
        <Image src="/images/logo-cuoc-doi.jpg" alt="Nền" fill className="object-cover" priority />
      </div>

      {/* Nút quay lại */}
      <div className="absolute top-6 left-6 z-50">
        <Link href="/khong-gian-van-hoa-hcm">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white/90 backdrop-blur-md rounded-full text-red-700 font-bold hover:bg-red-50 hover:scale-105 border border-red-100 shadow-sm transition-all">
            <ArrowLeft className="w-4 h-4" /> Về Không gian
          </button>
        </Link>
      </div>

      {/* HEADER BANNER - PHONG CÁCH BẢO TÀNG SÁNG */}
      <div className="relative w-full min-h-[70vh] flex items-center justify-center pt-20">
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Cột Trái: Chữ giới thiệu */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start"
          >
            <h2 className="text-red-700 tracking-[0.3em] text-sm font-bold mb-4 uppercase bg-red-50 px-4 py-1.5 rounded-full border border-red-100">
              Không gian Mỹ thuật & Tư liệu
            </h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">
              Chủ Tịch Hồ Chí Minh <br />
              <span className="text-red-700">
               Với Văn Hóa và Văn Nghệ Sĩ
              </span>
            </h1>
            <p className="text-gray-600 text-lg max-w-md leading-relaxed text-justify">
              Bộ sưu tập những tác phẩm nghệ thuật, infographic và nhiếp ảnh vô giá, ghi lại những khoảnh khắc lịch sử và chân dung bình dị của Chủ tịch Hồ Chí Minh.
            </p>
          </motion.div>

          {/* Cột Phải: Khung tranh Spotlight */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center items-center"
          >
            {/* Vệt sáng chiếu nền */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-red-100 blur-[80px] rounded-full pointer-events-none" />
            
            {/* Khung tranh (Frame) đã bỏ grayscale */}
            <div className="relative z-10 p-3 md:p-4 bg-white shadow-2xl border border-gray-200 rounded-xl">
              <div className="relative w-64 h-80 md:w-[22rem] md:h-[30rem] bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                <Image 
                  src="/images/logo-cuoc-doi.jpg" // Đổi sang hình Bác cho đúng chủ đề
                  alt="Tranh Bác Hồ"
                  fill
                  className="object-cover" 
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* DANH SÁCH CÁC TÁC PHẨM (XẾP XEN KẼ) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        
        <div className="flex justify-between items-end border-b-2 border-red-100 pb-4 mb-20">
          <h3 className="text-2xl font-black text-red-800 tracking-widest uppercase">
            Tác Phẩm Trưng Bày
          </h3>
          <span className="text-gray-500 text-sm font-bold">Cập nhật 2026</span>
        </div>

        <div className="space-y-32 md:space-y-40">
          {artworks.map((art, index) => (
            <motion.div 
              key={art.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              /* Hiệu ứng xen kẽ: Dòng chẵn ảnh trái, dòng lẻ ảnh phải */
              className={`flex flex-col gap-12 lg:gap-16 items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              
              {/* Khu vực ảnh (Đã cấu hình tự động vừa vặn, không bị cắt) */}
              <div className="w-full md:w-1/2 relative group">
                <div className="relative w-full bg-white p-3 md:p-4 shadow-xl border border-gray-200 rounded-2xl group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500">
                  {/* Sử dụng thẻ img chuẩn với w-full h-auto để ảnh dài cỡ nào cũng hiển thị trọn vẹn */}
                  <img 
                    src={art.image} 
                    alt={art.title} 
                    className="w-full h-auto object-contain rounded-lg border border-gray-100"
                  />
                </div>
                {/* Chú thích dán góc ảnh */}
                <div className="absolute -bottom-5 -right-4 md:-right-6 bg-red-700 text-white px-6 py-2 shadow-lg rounded-xl">
                  <p className="font-black tracking-widest">{art.year}</p>
                </div>
              </div>

              {/* Khu vực mô tả (Không thay đổi, giữ nguyên sự sang trọng) */}
              <div className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-8">
                <span className="text-red-600 text-sm font-bold tracking-[0.2em] mb-3 uppercase">
                  {art.artist}
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-6">
                  {art.title}
                </h2>
                <div className="w-12 h-1.5 bg-red-600 mb-6 rounded-full" />
                <p className="text-gray-600 leading-relaxed text-justify text-lg mb-8">
                  {art.description}
                </p>
                
                <div>
                  <button className="flex items-center gap-2 text-sm text-red-700 hover:text-red-900 transition-colors uppercase tracking-widest font-bold group/btn">
                    <Info className="w-4 h-4" /> 
                    <span className="w-8 h-[2px] bg-red-200 group-hover/btn:bg-red-700 transition-colors ml-2" />
                  </button>
                </div>
              </div>
              
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}