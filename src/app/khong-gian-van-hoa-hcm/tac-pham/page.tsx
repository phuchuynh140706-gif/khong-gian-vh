// src/app/khong-gian-van-hoa-hcm/tac-pham/page.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
// Lùi 3 bậc: tac-pham -> khong-gian-van-hoa-hcm -> app -> (vào) data/books
import { books } from "../../../data/books"; 

export default function TacPhamPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image src="/images/nen.jpg" alt="Nền" fill className="object-cover opacity-30" priority />
      </div>

      <div className="relative z-10">
        <div className="relative w-full border-b-4 border-yellow-400 shadow-sm bg-white overflow-hidden h-[30vh] flex flex-col justify-center items-center">
           <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
              className="text-3xl md:text-5xl font-black text-red-700 uppercase tracking-widest text-center"
            >
              Tác phẩm & Tư liệu
            </motion.h1>
            <div className="h-[2px] w-20 bg-red-600 mt-4" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12">
            <Link href="/khong-gian-van-hoa-hcm">
              <button className="flex items-center gap-2 px-6 py-3 bg-red-700 rounded-lg shadow-md text-white font-bold hover:bg-red-800 transition-all">
                <ArrowLeft className="w-5 h-5" /> Trở về
              </button>
            </Link>

            <div className="relative w-full md:w-96">
              <input 
                type="text" 
                placeholder="Tìm kiếm tác phẩm..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:border-red-500 text-gray-800 font-medium pl-12"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredBooks.map((book) => (
              <Link href={`/khong-gian-van-hoa-hcm/tac-pham/${book.slug}`} key={book.slug}>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full group"
                >
                  <div className="relative w-full aspect-[2/3] bg-gray-100 border-b border-gray-100 overflow-hidden">
                    <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4 flex-1 flex flex-col items-center text-center">
                    <h2 className="text-sm font-bold text-gray-800 line-clamp-3 group-hover:text-red-700 transition-colors">
                      {book.title}
                    </h2>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}