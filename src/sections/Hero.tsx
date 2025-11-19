"use client";
import ArrowIcon from "@/assets/arrow-right.svg";
import cogImage from "@/assets/fan_blueNe.png";
import cylinderImage from "@/assets/cylinder.png";
import noodleImage from "@/assets/noodle.png";
import Typewriter from "typewriter-effect";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useRef } from "react";
import BackgroundShapes from "@/sections/BackgroundShapes";


export const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section
    
      ref={heroRef}
     
    ><BackgroundShapes 
        shapes={[
          { type: "rect", x: 310, y: 570, w: 100, h: 300, color: "#facc15" }, // жёлтый прямоугольник
          { type: "circle", x: 270, y: 750, r: 60, color: "#06b6d4" },        // голубой круг
          { type: "rect", x: 49, y: 125, w: 70, h: 70, border: "#cd5700",  lineWidth: 12, },  // цвет оранж  контур
          { type: "circle", x: 139, y: 195, r: 8, color: "#6B8E23" },        // зеленый круг
          { type: "rect", x: 700, y: 770, w: 530, h: 80, border: "#9ca3af", lineWidth: 3 }, // серый контур низ
          { type: "rect", x: 970, y: 180, w: 170, h: 30,  border: "#484848", lineWidth: 2 },  // верх  серый контур
          { type: "rect", x: 870, y: 10, w: 120, h: 250, color: "#c0c0c0" }, // серый квадрат верх
          { type: "rect", x: 790, y: 770, w: 200, h: 220, color: "#6B8E23", border: "#9ca3af" },  // зелёный квадрат
        ]}
      />
       <main className="relative min-h-screen overflow-hidden">
      {/* Фоновые фигуры */}
      
      {/* Контент */}
      <div className="relative z-10 p-10">
        
       
      </div>
       <div className="container">
        <div className="md:flex items-center">
          <div className="md:w-[985px]">
             <h1 className="text-shadow-sm text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-b from-[rgb(107,142,35)] to-[rgb(107,142,35)] text-transparent bg-clip-text mt-6">
               <span className="underline decoration-2 italic  "> Первая Зелёная!</span><br /> 
            </h1>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-[#cd5700] mt-6">
              Утилизация <br /> и обезвреживание отходов
            </h1>
            <br />
            <h1 className="text-3xl md:text-5xl font-bold tracking-tighter  text-[#004d80]  flex flex-col items-start">
              <span>Медицинских!</span>
              <span className="self-center">Промышленных!</span>
              <span className="self-end">Биологических!</span>
            </h1>
             
            <p className="text-xl text-[#010D3E] tracking-tight mt-6">
             ООО &quot;Первая зеленая&quot;, специализируется на профессиональной утилизации и обезвреживании отходов ll-V классов опасности в Московской области, а также медицинских и биологических отходов..
            </p>
           
          </div>
         
        </div>
      </div>
    </main>
      
    </section>
  );
};
