// src/app/khong-gian-van-hoa-hcm/page.tsx
"use client";

import { motion } from "framer-motion";
import { BookOpen, Star, ArrowRight, Image as ImageIcon, MessageSquareHeart, Newspaper, Award, Palette, Library } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function HoChiMinhSpace() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans selection:bg-pink-200">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/images/nen-1.jpg" alt="Nền Không gian HCM" fill className="object-fill" priority />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 flex flex-col md:flex-row items-center justify-between h-full gap-10 pt-24 pb-12">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: "easeOut" }} className="w-full md:w-5/12 h-full flex items-end justify-center order-2 md:order-1 mt-10 md:mt-0">
            <Image src="/images/anh-bac.png" alt="Chủ tịch Hồ Chí Minh" width={600} height={800} className="object-contain drop-shadow-2xl max-h-[80vh] w-auto origin-bottom" priority />
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="w-full md:w-7/12 order-1 md:order-2 flex flex-col items-center md:items-start text-center md:text-left pt-10 md:pt-0">
            <motion.div variants={fadeInUp} className="mb-4 w-full max-w-[600px] flex justify-center md:justify-start">
              <Image src="/images/ten-1.png" alt="Không gian văn hóa Hồ Chí Minh" width={800} height={400} className="object-contain w-full drop-shadow-sm hover:scale-105 transition-transform duration-500" priority />
            </motion.div>

            {/* <motion.div variants={fadeInUp} className="w-full flex justify-center md:justify-start mb-10 md:pl-8">
              <div className="inline-block w-full max-w-[500px]">
                <p className="text-2xl md:text-3xl text-gray-900 font-bold italic drop-shadow-sm text-center">
                  "Không có gì quý hơn độc lập, tự do."
                </p>
                <p className="text-sm md:text-base text-red-700 uppercase tracking-widest font-black mt-3 text-right block w-full">
                  — Chủ tịch Hồ Chí Minh —
                </p>
              </div>
            </motion.div> */}

            <motion.div variants={fadeInUp} className="w-full flex justify-center md:justify-start md:pl-8">
              <button onClick={() => document.getElementById('gioi-thieu')?.scrollIntoView({ behavior: 'smooth' })} className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-full font-bold shadow-xl shadow-red-500/30 hover:scale-105 transition-transform flex items-center justify-center gap-2">
                Bắt đầu tìm hiểu <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. GIỚI THIỆU & CẤU TRÚC KHÔNG GIAN (MỚI THÊM) */}
      <section id="gioi-thieu" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        
        {/* Phần Text Giới thiệu */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="bg-white rounded-3xl shadow-sm border border-red-50 p-8 md:p-12 mb-16 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 via-yellow-400 to-red-600" />
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-black text-red-700 uppercase tracking-wide mb-6">
            Giới thiệu Không gian văn hóa Hồ Chí Minh 
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-600 leading-relaxed text-justify md:text-center text-lg mb-6">
            Không gian văn hóa Hồ Chí Minh trên không gian mạng do Đoàn TNCS Hồ Chí Minh Trường Đại học Quản lý và Công nghệ TP.HCM (UMT) chỉ đạo thực hiện, nằm trong hệ thống các nền tảng số nhằm giáo dục lý tưởng cách mạng cho sinh viên.
          </motion.p>
          <motion.p variants={fadeInUp} className="text-gray-600 leading-relaxed text-justify md:text-center text-lg">
            Không gian bao gồm hệ thống các chuyên mục được thiết kế trực quan, hiện đại, nhằm tạo ra môi trường rèn luyện để phát huy tính sinh động, thực tiễn của việc học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh.
          </motion.p>
        </motion.div>

        {/* Phần Sơ đồ Không gian (4 Trụ cột) */}
        {/* <div className="text-center mb-12">
          <h3 className="text-2xl font-black text-gray-900 mb-2">Cấu trúc <span className="text-red-600">Nền tảng</span></h3>
          <div className="w-16 h-1 bg-red-500 mx-auto rounded-full" />
        </div> */}

        {/* <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"> */}
          
          {/* Trụ cột 1 */}
          {/* <motion.div variants={fadeInUp} className="flex gap-6 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 shrink-0 bg-red-50 rounded-full flex items-center justify-center text-red-600">
              <Newspaper className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-red-700 mb-3">1. Không gian "Làm theo lời Bác"</h4>
              <ul className="space-y-2 text-sm font-medium text-gray-600">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"/> Chuyên mục: Tin tức - Sự kiện</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"/> Kênh truyền thông: "Tuổi trẻ UMT"</li>
              </ul>
            </div>
          </motion.div> */}

          {/* Trụ cột 2 */}
          {/* <motion.div variants={fadeInUp} className="flex gap-6 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 shrink-0 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
              <Library className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-blue-700 mb-3">2. Không gian Chuyên đề</h4>
              <ul className="space-y-2 text-sm font-medium text-gray-600">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"/> Chuyên mục: Ngòi bút sáng trong</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"/> Chuyên trang: Âm vang lời Bác</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"/> Chuyên trang: Di sản Hồ Chí Minh</li>
              </ul>
            </div>
          </motion.div> */}

          {/* Trụ cột 3 */}
          {/* <motion.div variants={fadeInUp} className="flex gap-6 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 shrink-0 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-yellow-700 mb-3">3. Không gian "Dưới cờ vinh quang"</h4>
              <ul className="space-y-2 text-sm font-medium text-gray-600">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-500"/> Chuyên mục: Gương cá nhân tiêu biểu</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-500"/> Chuyên mục: Gương tập thể xuất sắc</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-500"/> Chuyên mục: Mô hình, Giải pháp thực tiễn</li>
              </ul>
            </div>
          </motion.div> */}

          {/* Trụ cột 4 */}
          {/* <motion.div variants={fadeInUp} className="flex gap-6 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 shrink-0 bg-green-50 rounded-full flex items-center justify-center text-green-600">
              <Palette className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-green-700 mb-3">4. Không gian Sinh hoạt</h4>
              <ul className="space-y-2 text-sm font-medium text-gray-600">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-400"/> Chuyên mục: Sân chơi kiến thức</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-400"/> Chuyên mục: Thử thách nghệ thuật</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-400"/> Diễn đàn: Khát vọng non sông</li>
              </ul>
            </div>
          </motion.div>

        </motion.div> */}
      </section>

      {/* 3. CHUYÊN MỤC NỔI BẬT (Giữ nguyên phần Card 4 khối) */}
      <section className="pb-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Không Gian <span className="text-red-600">Khám Phá </span></h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-red-600 to-pink-500 mx-auto rounded-full" />
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <Link href="/khong-gian-van-hoa-hcm/cuoc-doi" className="col-span-1 md:col-span-2 group relative overflow-hidden rounded-3xl bg-white shadow-md border border-pink-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 block">
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 to-transparent z-10 p-8 md:p-10 flex flex-col justify-end">
              <Star className="w-10 h-10 text-yellow-400 mb-4" />
              <h3 className="text-3xl font-bold text-white mb-2">Cuộc đời & Sự nghiệp</h3>
              <p className="text-white/90 max-w-md mb-6">Hành trình tìm đường cứu nước và lãnh đạo cách mạng Việt Nam của Chủ tịch Hồ Chí Minh.</p>
              <span className="w-max px-6 py-2 bg-yellow-400 text-red-900 font-bold rounded-full text-sm group-hover:bg-white transition-colors inline-block">Tìm hiểu thêm</span>
            </div>
<div
  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 opacity-90"
  style={{ backgroundImage: "url('/images/logo-cuoc-doi.jpg')" }}
/>          </Link>

          {/* Card 2 */}
          <Link href="/khong-gian-van-hoa-hcm/tac-pham" className="col-span-1 group relative overflow-hidden rounded-3xl bg-white shadow-md border border-pink-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between block">
            <div>
              <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Tác phẩm & Di chúc</h3>
              <p className="text-gray-500 text-sm mb-6">Thư viện sách điện tử lưu trữ các bài báo, bài thơ và tư tưởng của Người.</p>
            </div>
            <span className="text-red-600 font-bold flex items-center gap-1 group-hover:gap-3 transition-all">
              Đọc tài liệu <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          {/* Card 3 */}
          <Link href="/khong-gian-van-hoa-hcm/trien-lam" className="col-span-1 group relative overflow-hidden rounded-3xl bg-white shadow-md border border-pink-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between block">
            <div>
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <ImageIcon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Triển lãm Ảnh</h3>
              <p className="text-gray-500 text-sm mb-6">Thư viện hình ảnh lịch sử quý giá qua các thời kỳ cách mạng.</p>
            </div>
            <span className="text-blue-600 font-bold flex items-center gap-1 group-hover:gap-3 transition-all">
              Xem thư viện <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          {/* Card 4 */}
          <Link href="/khong-gian-van-hoa-hcm/cam-nghi" className="col-span-1 md:col-span-2 group relative overflow-hidden rounded-3xl bg-blue-600 shadow-lg p-8 md:p-10 flex flex-col md:flex-row items-center justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 block">
            <div className="z-10 relative text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-2">
                <MessageSquareHeart className="w-6 h-6 text-pink-300" /> Thanh niên thế hệ Bác Hồ
              </h3>
              <p className="text-blue-100 max-w-md">Viết cảm nhận, chia sẻ suy nghĩ và quyết tâm học tập làm theo lời Bác.</p>
            </div>
            <span className="mt-6 md:mt-0 z-10 px-8 py-3 bg-white group-hover:bg-pink-50 text-blue-700 rounded-full font-bold transition-colors whitespace-nowrap inline-block">
              Gửi cảm nghĩ ngay
            </span>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}