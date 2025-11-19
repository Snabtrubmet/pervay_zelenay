"use client";

import avatar2 from "@/assets/avatar-2.png";
import avatar3 from "@/assets/avatar-3.png";
import avatar4 from "@/assets/avatar-4.png";
import avatar5 from "@/assets/avatar-5.png";
import avatar6 from "@/assets/avatar-6.png";
import avatar7 from "@/assets/avatar-7.png";
import avatar8 from "@/assets/avatar-8.png";
import avatar9 from "@/assets/avatar-9.png";
import Image from "next/image";
import { motion } from "framer-motion";

import BackgroundShapes from "@/sections/BackgroundShapes";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import React, { useRef, useLayoutEffect } from "react";
import DrawSvg from "./DrawSvg";

const RoadMapItem = ({
  title,
  subText,
  addToRef,
}: {
  title: string;
  subText: string;
  addToRef: (el: HTMLLIElement) => void;
}) => {
  return (
    <div className="w-4/5 md:w-2/5 sm:mt-12 p-4 border-2 rounded-br-xl mt-20  border-gray-800">
      <p className="bg-gray-100 text-gray-900 p-4 border border-gray-800 rounded-lg">
        <span className="block text-2xl font-semibold capitalize">{title}</span>
        <span className="block text-sm mt-2 text-gray-600">{subText}</span>
      </p>
    </div>
  );
};

const Roadmap = () => {
  const revealRefs = useRef<HTMLLIElement[]>([]);
  revealRefs.current = [];
  gsap.registerPlugin(ScrollTrigger);

  const addToRefs = (element: HTMLLIElement) => {
    if (element && !revealRefs.current.includes(element)) {
      revealRefs.current.push(element);
    }
  };

  useLayoutEffect(() => {
    let t1 = gsap.timeline();
    revealRefs.current.forEach((el, index) => {
      t1.fromTo(
        el.childNodes[0],
        { y: 0 },
        {
          y: "-30%",
          scrollTrigger: {
            id: `section-${index}`,
            trigger: el,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
        }
      );
    });
  }, []);

  return (
    <section className="relative w-full min-h-screen ">
      <h1 className="mt-32 text-4xl md:text-5xl font-bold text-[#cd5700] capitalize mx-auto my-6  w-fit">
       <span className="underline decoration-2 italic font-black "> Дорожная карта</span><br /> 
      </h1>

      <div className="w-[70%] md:w-[80%] lg:w-[90%] mx-auto h-[200vh] flex justify-center items-center relative">
        <div className="flex justify-center items-center">
          <DrawSvg />
        </div>
        
<ul className=" mt-72  pt-8 flex flex-col w-full h-full gap-8 break-words ">
  <li>&nbsp;</li>
  {[ 
    { title: "Открытие производственной площадки", subText: "Открытие производственной площадки 11.06.2025" },
    { title: "Закуп печей", subText: "запуск в производство октябрь 2025.." },
    { title: "Доп Мощности", subText: "Ноябрь 2025 года..." },
    { title: "Получение лицензии", subText: "Декабрь 2025 года..." },
    { title: "Выход на 85 %", subText: "февраль 2026 года..." },
  ].map((item, index) => (
    <li key={index} className={`w-full flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
      <RoadMapItem
        addToRef={addToRefs}
        title={item.title}
        subText={item.subText}
      />
    </li>
  ))}
</ul>
      </div>
      
    </section>
  );
};

export const Testimonials = () => {
  return (
    <section>
      <BackgroundShapes
        shapes={[
          { type: "rect", x: 50, y: 2410, w: 300, h: 70, color: "#facc15" },//жел квадр
          { type: "circle", x: 270, y: 2360, r: 60, color: "#06b6d4" }, //синий кр
         // { type: "rect", x: 20, y: 1740, w: 100, h: 100, border: "#cd5700", lineWidth: 17 }, // оранж квадр
         // { type: "circle", x: 150, y: 1835, r: 15, color: "#6B8E23" }, // зел кр
         // { type: "rect", x: 990, y: 1550, w: 80, h: 530, border: "#9ca3af", lineWidth: 2 }, // серый прямоуг
          { type: "rect", x: 380, y: 3780, w: 450, h: 30, border: "#484848", lineWidth: 3 }, //квадрат рамка
          //{ type: "rect", x: 870, y: 160, w: 120, h: 250, color: "#c0c0c0" }, // серый квадр верх
          { type: "rect", x: 580, y: 3670, w: 240, h: 280, color: "#6B8E23", border: "#9ca3af" }, // зел квадрат
        ]}
      /> 
      <div className="relative z-10 ">
      <Roadmap />
      </div>
    </section>
  );
};
