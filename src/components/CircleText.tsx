"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin"; // Импортируем плагин
import Image from "next/image";



// Регистрируем плагин
gsap.registerPlugin(MotionPathPlugin);

const RotatingImage = () => {
  const imgRef = useRef<HTMLDivElement>(null);
  const radius = 0.0001; // Радиус круга
  const duration = 5; // Время полного оборота

  useEffect(() => {
    if (imgRef.current) {
      // Одна анимация для вращения и движения по кругу
      gsap.to(imgRef.current, {
        motionPath: {
          path: `M ${radius} 0 A ${radius} ${radius} 0 1 1 -${radius} 0 A ${radius} ${radius} 0 1 1 ${radius} 0`, // Описание пути (круг)
          align: imgRef.current, // Привязка элемента к пути
          alignOrigin: [0.5, 0.5], // Центр вращения
        },
        rotation: -360, // Вращаем картинку на 360 градусов за каждый цикл
        repeat: -1, // Повторяем бесконечно
        duration: duration, // Время для полного оборота
        ease: "linear", // Линейная анимация
      });
    }
  }, []);

  return (
    <div className="relative w-16 h-16 flex items-center justify-center border border-gray-300 rounded-full">
      {/* Центр круга */}
      <div className="w-6 h-6">
        <Image src="/images/1logo.png" alt="logo" width={24} height={24} className="w-auto h-6 rounded-xl" />
      </div>

      {/* Вращающаяся картинка */}
      <div ref={imgRef} className="absolute w-14 h-14">
        <Image src="/images/PZRound.png" alt="Rotating" width={56} height={56} />
      </div>
    </div>
  );
};

export default RotatingImage;
