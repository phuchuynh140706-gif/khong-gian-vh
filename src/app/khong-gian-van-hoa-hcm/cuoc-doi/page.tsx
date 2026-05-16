// src/app/khong-gian-van-hoa-hcm/cuoc-doi/page.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CuocDoiPage() {
  const periods = [
    {
      id: "giai-doan-1",
      years: "1890 - 1911",
      title: "Thời thơ ấu và tuổi thanh niên",
      content: (
        <div className="space-y-4 text-gray-700 text-justify leading-relaxed">
          <p>
            Chủ tịch Hồ Chí Minh (lúc nhỏ tên là Nguyễn Sinh Cung, khi đi học là Nguyễn Tất Thành, trong nhiều năm hoạt động cách mạng lấy tên là Nguyễn Ái Quốc), sinh ngày 19/5/1890 ở làng Kim Liên, xã Nam Liên (nay là xã Kim Liên), huyện Nam Đàn, tỉnh Nghệ An.
          </p>
          <p>
            Người sinh ra trong một gia đình nhà nho yêu nước, lớn lên ở một địa phương có truyền thống anh dũng chống giặc ngoại xâm. Sống trong hoàn cảnh đất nước chìm dưới ách đô hộ của thực dân Pháp, thời thơ ấu và niên thiếu của Người tận mắt chứng kiến nỗi khổ cực của đồng bào và những phong trào đấu tranh chống Pháp. Từ đó, Người sớm nung nấu ý chí đánh đuổi thực dân, giành độc lập cho đất nước.
          </p>
          
          {/* Đã thêm ảnh Làng Sen của bạn */}
          <div className="my-6 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative group bg-white">
            <img 
              src="/images/lang-sen.jpg" 
              alt="Khu di tích Làng Sen" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>
      )
    },
    {
      id: "giai-doan-2",
      years: "1911 - 1920",
      title: "Hành trình vĩ đại tìm đường cứu nước",
      content: (
        <div className="space-y-4 text-gray-700 text-justify leading-relaxed">
          <p>
            Ngày 5/6/1911, với tên gọi Nguyễn Tất Thành, Người lên chiếc tàu thương mại Amiral Latouche Tréville rời bến cảng Nhà Rồng (Sài Gòn), bắt đầu cuộc hành trình vĩ đại tìm con đường giải phóng dân tộc.
          </p>
          <p>
            Từ năm 1912 đến năm 1917, dưới cái tên Nguyễn Ái Quốc, Người đã đi qua nhiều nước ở châu Á, châu Âu, châu Mỹ, châu Phi. Sống và làm hòa mình với giai cấp công nhân thế giới, Người nhận ra: Chủ nghĩa đế quốc, thực dân là cội nguồn của mọi đau khổ.
          </p>
          <p>
            Năm 1920, Người đọc "Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa" của V.I.Lênin. Từ đây, Người tìm thấy con đường cứu nước đúng đắn: Con đường cách mạng vô sản. Cuối năm 1920, Người tham gia sáng lập Đảng Cộng sản Pháp.
          </p>

          {/* Đã thêm ảnh con Tàu của bạn */}
          <div className="my-6 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative group bg-white">
            <img 
              src="/images/tau.jpg" 
              alt="Hành trình tìm đường cứu nước" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>
      )
    },
    {
      id: "giai-doan-3",
      years: "1921 - 1930",
      title: "Chuẩn bị và thành lập Đảng Cộng sản Việt Nam",
      content: (
        <div className="space-y-4 text-gray-700 text-justify leading-relaxed">
          <p>
            Từ năm 1921 đến 1930, Nguyễn Ái Quốc tích cực truyền bá chủ nghĩa Mác - Lênin vào phong trào công nhân và phong trào yêu nước Việt Nam, chuẩn bị lý luận cho sự ra đời của Đảng Cộng sản. Người sáng lập Hội Việt Nam Cách mạng Thanh niên (1925) tại Quảng Châu, Trung Quốc.
          </p>
          <p>
            Mùa Xuân năm 1930, từ ngày 6/1 đến ngày 7/2, tại Cửu Long (Hồng Kông), Người chủ trì Hội nghị hợp nhất các tổ chức cộng sản trong nước, chính thức thành lập Đảng Cộng sản Việt Nam. Hội nghị đã thông qua Chánh cương vắn tắt, Sách lược vắn tắt do Người khởi thảo.
          </p>
          <div className="my-6 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative group bg-white">
            <img 
              src="/images/hoi-nghi.jpg" 
              alt="Hội Nghị Thành Lập Đảng" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>
      )
    },
    {
      id: "giai-doan-4",
      years: "1930 - 1945",
      title: "Lãnh đạo đấu tranh và Cách mạng tháng Tám",
      content: (
        <div className="space-y-4 text-gray-700 text-justify leading-relaxed">
          <p>
            Ngày 28/1/1941, sau 30 năm bôn ba hoạt động ở nước ngoài, Người trở về Tổ quốc (tại Pác Bó, Cao Bằng), trực tiếp lãnh đạo phong trào cách mạng trong nước. Người triệu tập Hội nghị Trung ương 8 (5/1941), thành lập Mặt trận Việt Minh, xây dựng lực lượng vũ trang và căn cứ địa cách mạng.
          </p>
          <p>
            Tháng 8/1945, chớp thời cơ ngàn năm có một, Người lãnh đạo toàn dân tộc nổi dậy Tổng khởi nghĩa giành chính quyền thắng lợi.
          </p>
          <p className="font-bold text-red-700">
            Ngày 2/9/1945, tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập lịch sử, khai sinh ra nước Việt Nam Dân chủ Cộng hòa.
          </p>
          <div className="my-6 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative group bg-white">
            <img 
              src="/images/tuyen-ngon.jpg" 
              alt="Tuyên Ngôn Độc Lập" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>
      )
    },
    {
      id: "giai-doan-5",
      years: "1945 - 1954",
      title: "Lãnh đạo cuộc kháng chiến chống Pháp",
      content: (
        <div className="space-y-4 text-gray-700 text-justify leading-relaxed">
          <p>
            Ngay sau khi giành độc lập, thù trong giặc ngoài bao vây, đất nước trong tình thế "ngàn cân treo sợi tóc". Chủ tịch Hồ Chí Minh đã tài tình chèo lái con thuyền cách mạng, vừa mềm dẻo ngoại giao, vừa cương quyết bảo vệ chủ quyền.
          </p>
          <p>
            Tháng 12/1946, Người ra "Lời kêu gọi toàn quốc kháng chiến", mở đầu cuộc trường kỳ kháng chiến chống thực dân Pháp. Trải qua 9 năm gian khổ, dưới sự lãnh đạo của Đảng và Bác Hồ, quân dân ta đã làm nên chiến thắng Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu" (1954), buộc Pháp phải ký Hiệp định Genève.
          </p>
          <div className="my-6 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative group bg-white">
            <img 
             src="/images/bien-gioi.jpg" 
              alt="Bác và Đại Tướng họp bàn chiến thuật" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>
      )
    },
    {
      id: "giai-doan-6",
      years: "1954 - 1969",
      title: "Xây dựng Chủ nghĩa Xã hội và đấu tranh thống nhất",
      content: (
        <div className="space-y-4 text-gray-700 text-justify leading-relaxed">
          <p>
            Miền Bắc hoàn toàn giải phóng, bước vào thời kỳ quá độ lên chủ nghĩa xã hội, làm hậu phương vững chắc cho tiền tuyến lớn miền Nam. Chủ tịch Hồ Chí Minh đã dành trọn những năm tháng cuối đời để lãnh đạo nhân dân thực hiện hai nhiệm vụ chiến lược: Xây dựng CNXH ở miền Bắc và giải phóng miền Nam, thống nhất đất nước.
          </p>
          <p>
            Ngày 2/9/1969, Chủ tịch Hồ Chí Minh qua đời, để lại muôn vàn tình thương yêu cho toàn Đảng, toàn dân, toàn quân và bạn bè quốc tế. Trước lúc đi xa, Người để lại bản Di chúc lịch sử - một tài sản tinh thần vô giá, ngọn đuốc soi đường cho cách mạng Việt Nam.
          </p><div className="my-6 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative group bg-white">
            <img 
              src="/images/hop.jpg" 
              alt="Bác Hồ Họp với bộ chính trị" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="relative min-h-screen font-sans pb-20">
      
      {/* 1. BACKGROUND NỀN TOÀN TRANG (Màu nền hoa sen trống đồng ổn áp) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image 
          src="/images/nen.jpg" 
          alt="Nền Không gian HCM" 
          fill 
          className="object-cover opacity-60" 
          priority
        />
        <div className="absolute inset-0 bg-[#FDFBF7]/85 backdrop-blur-[2px]" />
      </div>

      {/* 2. NỘI DUNG CHÍNH */}
      <div className="relative z-10">
        
        {/* HEADER BANNER - SỬ DỤNG ẢNH LOGO-CUOC-DOI.JPG KHÔNG MÉO, KHÔNG GIÃN */}
        <div className="relative w-full border-b-4 border-yellow-400 shadow-sm bg-[#FDFBF7] overflow-hidden">
          <Image 
            src="/images/logo-cuoc-doi.jpg" // Đã chỉnh sửa đúng tên file ảnh của bạn
            alt="Banner Cuộc đời và Sự nghiệp" 
            width={1920} 
            height={600} 
            className="w-full h-auto object-contain" 
            priority
          />

          <div className="absolute inset-0 bg-white/10 z-10 pointer-events-none" />
          
          {/* KHỐI CHỮ: Đổ bóng sáng trắng ôm quanh chữ đỏ nổi bật */}
          <div className="absolute inset-0 z-20 w-full max-w-7xl mx-auto flex flex-col justify-center">
            <div className="w-full md:w-1/2 ml-auto flex flex-col items-center justify-center px-4 pb-4 md:pb-12">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="text-2xl sm:text-4xl md:text-5xl font-black text-red-700 uppercase tracking-widest text-center"
                style={{ textShadow: "0 0 15px rgba(255,255,255,1), 0 0 30px rgba(255,255,255,1)" }}
              >
                Tiểu sử & Cuộc đời
              </motion.h1>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.2 }} 
                className="flex items-center justify-center gap-2 md:gap-3 w-full mt-3 md:mt-5"
              >
                <div className="h-[2px] w-6 md:w-12 bg-red-600 shadow-[0_0_5px_white]" />
                <p className="text-red-800 font-bold text-[10px] sm:text-xs md:text-sm uppercase tracking-widest text-center bg-white/80 px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/50 shadow-sm">
                  Chủ tịch Hồ Chí Minh (1890 - 1969)
                </p>
                <div className="h-[2px] w-6 md:w-12 bg-red-600 shadow-[0_0_5px_white]" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT (Cấu trúc 2 cột) */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            
            {/* CỘT TRÁI: MỤC LỤC BÁM DÍNH & NÚT QUAY LẠI */}
            <div className="w-full lg:w-1/3 sticky top-28 space-y-6">
              
              <Link href="/khong-gian-van-hoa-hcm" className="block">
                <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-red-700 to-red-600 rounded-2xl shadow-lg border border-red-800 text-white font-bold hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  <ArrowLeft className="w-5 h-5" /> Về trang Không gian
                </button>
              </Link>

              <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-sm border border-red-50 p-6 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-400 to-red-600" />
                <h3 className="text-lg font-black text-gray-900 mb-6 uppercase border-b border-gray-100 pb-4 flex items-center gap-2 mt-2">
                  <Calendar className="w-5 h-5 text-red-600" /> Các giai đoạn lịch sử
                </h3>
                <ul className="space-y-3">
                  {periods.map((p) => (
                    <li key={p.id}>
                      <a 
                        href={`#${p.id}`} 
                        className="group block px-4 py-3 rounded-2xl hover:bg-red-50 hover:text-red-700 transition-all text-gray-700 font-medium text-sm leading-relaxed border border-transparent hover:border-red-100"
                      >
                        <span className="font-black text-red-600 block mb-1 text-base group-hover:translate-x-1 transition-transform">{p.years}</span>
                        {p.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* CỘT PHẢI: NỘI DUNG CHI TIẾT */}
            <div className="w-full lg:w-2/3 space-y-16 bg-white/90 backdrop-blur-md p-8 md:p-14 rounded-3xl shadow-sm border border-red-50">
              {periods.map((p) => (
                <motion.div 
                  key={p.id} 
                  id={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="scroll-mt-32" 
                >
                  <div className="mb-8">
                    <span className="inline-block px-5 py-2 rounded-lg bg-red-50 text-red-700 font-black tracking-widest text-sm mb-4 border border-red-100">
                      GIAI ĐOẠN {p.years}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                      {p.title}
                    </h2>
                    <div className="w-20 h-1.5 bg-red-600 mt-6 rounded-full" />
                  </div>
                  
                  <div className="prose prose-lg max-w-none text-gray-600">
                    {p.content}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}