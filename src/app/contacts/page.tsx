"use client";

import { motion } from "framer-motion";
import PdfEmbed from "@/components/PdfEmber";
import BackgroundShapes from "@/sections/BackgroundShapes";



export default function Page() {
  
  return (
    <section className="bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] page-specific py-3">
         <BackgroundShapes 
                 shapes={[
                   { type: "rect", x: 310, y: 570, w: 100, h: 300, color: "#facc15" }, // жёлтый прямоугольник
                   { type: "circle", x: 270, y: 750, r: 60, color: "#06b6d4" },        // голубой круг
                   { type: "rect", x: 180, y: 40, w: 100, h: 100, border: "#cd5700",  lineWidth: 17, },  // цвет оранж  контур
                   { type: "circle", x: 310, y: 135, r: 15, color: "#6B8E23" },        // зеленый круг
                   { type: "rect", x: 700, y: 970, w: 530, h: 80, border: "#9ca3af", lineWidth: 5 }, // серый контур низ
                   { type: "rect", x: 970, y: 180, w: 170, h: 30,  border: "#484848", lineWidth: 5 },  // верх  серый контур
                   { type: "rect", x: 870, y: 10, w: 120, h: 250, color: "#c0c0c0" }, // серый квадрат верх
                   { type: "rect", x: 770, y: 800, w: 240, h: 280, color: "#6B8E23", border: "#9ca3af" },  // зелёный контур
                 ]}
               />
      <div className="container relative z-10">
        <div className="section-heading">
          <div className="flex justify-center">
            <div className="tag">Первая зеленая</div>
          </div>
          <motion.div
            className="section-title pt-10"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 1 }}
          >
            <h2>Карточка предприятия</h2>
          </motion.div>
        </div>
      <div className="relative  w-100% border-[#dcdddd] border-2 rounded-2xl  mt-20 mb-60">
             <p className="section-description mt-10 font-bold ">
            ✔Юридический адрес:
            </p>
            <p  className="section-description mt-5 "> 140108, Московская обл. город Раменское,
                  Дорожный проезд, стр.2А/1, офис 8  <br /> 
                 </p>

           <p className="section-description mt-10 font-bold ">
            ✔Адрес базы:
            </p>
            <p  className="section-description mt-5 ">  Московская обл. город Раменское,
                  Донинское шоссе, 4-й километр, стр5  <br /> 
                 </p>
           
           <p className="section-description mt-10 font-bold ">
                        ✔ Телефон: 
              
          </p>
            <p  className="section-description mt-5 ">+7 963 945 40 36   </p>
          <p className="section-description mt-10 font-bold ">
             ✔ Почта:
            </p>
           
                        <p  className="section-description mt-5 ">1zelenay@inbox.ru  <br />
          
            <br />
          </p>
        </div>
       
      </div><br/>
    </section>
  );
}