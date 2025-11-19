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
import BackgroundShapes from "@/sections/BackgroundShapes";
import { motion } from "framer-motion";
import React from "react";
import { cn } from "@/components/lib/utils";
import { LogoTicker } from "@/sections/LogoTicker";

const testimonials = [
  {
    text: "Очень довольны работой! Специалисты компании знают своё дело!",
    imageSrc: "/images/avatar-1.png",
    name: "Jamie Rivera",
    username: "@JamieTechGroup",
  },
  {
    text: "Настоящим письмом сообщаю, что на протяжении длительного сотрудничества с ООО «Первая Зеленая», данная компания зарекомендовала себя надежным и исполнительным партнером, добросовестно выполняющим принятые на себя обязательства. Отличительной чертой работы с ООО « Первая Зеленая » является возможность всегда найти оптимальный вариант для выполнения требований заказчика в необходимые ему сроки. Так же эту компанию характеризует оперативная и организованная работа ее сотрудников, проявление эмпатии и понимания всех обстоятельсте деятельности клиента.Рекомендуем ООО « Первая Зеленая » как надежного и проверенного партнёра. ",
    imageSrc: avatar2.src,
    name: "ООО ГрандИнжиниринг",
    username: "@Grande Ingegneria",
  },
  {
    text: "ООО  «Центр системы» сотрудничает с Общество с ограниченной ответственностью « Первая Зеленая »  в рамках договора по оказанию работ по экологическому сопровождению.За время нашего сотрудничества мы отмечаем высокий профессионализм специалистов, в частности, Владимиром, заместителя руководителя Коммерческого отдела Групы Компаний « Первая Зеленая ». Мы благодарны ООО « Первая Зеленая » за профессиональный подход и внимательное отношение, за оказание качественных услуг в целом. Наша компания планирует долгосрочные деловые отношения с ООО « Первая Зеленая » и рекомендует сотрудничество с данной компанией.",
    imageSrc: avatar3.src,
    name: "ООО  «Центр системы»",
    username: "@centrSistems",
  },
  {
    text: "ООО «ЭкОФерм» выражает благодарность ООО « Первая Зеленая » за выполненный комплекс услуг по утилизации отходов. За период нашего сотрудничества специалисты ООО « Первая Зеленая » зарекомендовали себя как профессионалы своего дела. Услуги были выполнены в соответствии со всеми требованиями, качественно и в срок. Также выражаем отдельную благодарность за оперативную работу и ответственный подход к делу менеджера Владимиру. Наша компания рекомендует ООО « Первая Зеленая » как надежного партнера и будет рада продолжать взаимное сотрудничество и в будущем.",
    imageSrc: avatar9.src,
    name: "ООО «ЭкОФерм»",
    username: "@eco",
  },
  {
    text: "Выражаю благодарность ООО «Первая Зеленая»  за качество и оперативность выполнения поставленных задач, соблюдение установленных сроков. Хотелось бы отметить постоянный клиентоориентированный подход со стороны ООО «Первая Зеленая» , а также профессионализм сотрудников.",
    imageSrc: avatar5.src,
    name: "ООО Астор",
    username: "@RuAstor",
  },
  {
    text: "Выражаю благодарность ООО «Первая Зеленая»  за качество и оперативность выполнения поставленных задач, соблюдение установленных сроков. Хотелось бы отметить постоянный клиентоориентированный подход со стороны ООО «Первая Зеленая» , а также профессионализм сотрудников.",
    imageSrc: avatar6.src,
    name: "ООО Астор",
    username: "@RuAstor",
  },
  {
    text: "Настоящим письмом сообщаю, что на протяжении длительного сотрудничества с ООО «Первая Зеленая», данная компания зарекомендовала себя надежным и исполнительным партнером, добросовестно выполняющим принятые на себя обязательства. Отличительной чертой работы с ООО « Первая Зеленая » является возможность всегда найти оптимальный вариант для выполнения требований заказчика в необходимые ему сроки. Так же эту компанию характеризует оперативная и организованная работа ее сотрудников, проявление эмпатии и понимания всех обстоятельсте деятельности клиента.Рекомендуем ООО « Первая Зеленая » как надежного и проверенного партнёра. ",
     imageSrc: avatar7.src,
    name: "ООО ГрандИнжиниринг",
    username: "@Grande Ingegneria",
  },
  {
    text:"ООО  «Центр системы» сотрудничает с Общество с ограниченной ответственностью « Первая Зеленая »  в рамках договора по оказанию работ по экологическому сопровождению.За время нашего сотрудничества мы отмечаем высокий профессионализм специалистов, в частности, Владимиром, заместителя руководителя Коммерческого отдела Групы Компаний « Первая Зеленая ». Мы благодарны ООО « Первая Зеленая » за профессиональный подход и внимательное отношение, за оказание качественных услуг в целом. Наша компания планирует долгосрочные деловые отношения с ООО « Первая Зеленая » и рекомендует сотрудничество с данной компанией.",
    imageSrc: avatar8.src,
    name: "ООО  «Центр системы»",
    username: "@centrSistems",
  },
  {
    text: "ООО «ЭкОФерм» выражает благодарность ООО « Первая Зеленая » за выполненный комплекс услуг по утилизации отходов. За период нашего сотрудничества специалисты ООО « Первая Зеленая » зарекомендовали себя как профессионалы своего дела. Услуги были выполнены в соответствии со всеми требованиями, качественно и в срок. Также выражаем отдельную благодарность за оперативную работу и ответственный подход к делу менеджера Владимиру. Наша компания рекомендует ООО « Первая Зеленая » как надежного партнера и будет рада продолжать взаимное сотрудничество и в будущем.",
     imageSrc: avatar9.src,
    name: "ООО «ЭкОФерм»",
    username: "@eco",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) => (
  <div className={props.className}>
    <motion.div
      animate={{
        translateY: "-50%",
      }}
      transition={{
        duration: props.duration || 45,
        repeat: Infinity,
        ease: "easeInOut",
        repeatType: "loop",
      }}
      className="flex flex-col gap-6 pb-6"
    >
      {[...new Array(2)].fill(0).map((_, index) => (
        <React.Fragment key={index}>
          {props.testimonials.map(({ text, imageSrc, name, username }) => (
            <div key={name} className="card">
              {/* Добавлен key={name}, чтобы избежать ошибки React */}
              <div>{text}</div>
              <div className="flex items-center gap-2 mt-5">
                <Image
                  src={imageSrc}
                  alt={name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full"
                />
                <div className="flex flex-col">
                  <div className="font-medium tracking-tight leading-5">
                    {name}
                  </div>
                  <div className="leading-5 tracking-tight">{username}</div>
                </div>
              </div>
            </div>
          ))}
        </React.Fragment>
      ))}
    </motion.div>
  </div>
);

const BackgroundGrids = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 grid h-full w-full -rotate-45 transform select-none grid-cols-2 gap-10 md:grid-cols-4">
      <div className="relative h-full w-full">
        <GridLineVertical className="left-0" />
        <GridLineVertical className="left-auto right-0" />
      </div>
      <div className="relative h-full w-full">
        <GridLineVertical className="left-0" />
        <GridLineVertical className="left-auto right-0" />
      </div>
      <div className="relative h-full w-full bg-gradient-to-b from-transparent via-neutral-100 to-transparent">
        <GridLineVertical className="left-0" />
        <GridLineVertical className="left-auto right-0" />
      </div>
      <div className="relative h-full w-full">
        <GridLineVertical className="left-0" />
        <GridLineVertical className="left-auto right-0" />
      </div>
    </div>
  );
};

const GridLineVertical = ({
  className,
  offset,
}: {
  className?: string;
  offset?: string;
}) => {
  return (
    <div
      style={
        {
          "--background": "#ffffff",
          "--color": "rgba(0, 0, 0, 0.2)",
          "--height": "5px",
          "--width": "1px",
          "--fade-stop": "90%",
          "--offset": offset || "150px", //-100px if you want to keep the line inside
          "--color-dark": "rgba(255, 255, 255, 0.3)",
          maskComposite: "exclude",
        } as React.CSSProperties
      }
      className={cn(
        "absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)]",
        "bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)]",
        "[background-size:var(--width)_var(--height)]",
        "[mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]",
        "[mask-composite:exclude]",
        "z-30",
        "",
        className
      )}
    ></div>
    
  );
};
export default function Page() { 
  return (
    <section >
     
     <BackgroundShapes
             shapes={[
               { type: "rect", x: 100, y: 150, w: 100, h: 300, color: "#facc15" }, // жёлтый прямоугольник
               { type: "circle", x: 200, y: 350, r: 60, color: "#06b6d4" },        // голубой круг
               { type: "rect", x: 400, y: 200, w: 150, h: 150, color: "#84cc16" }, // зелёный квадрат
               { type: "rect", x: 50, y: 50, w: 200, h: 120, border: "#9ca3af" },  // серый контур
               { type: "rect", x: 500, y: 400, w: 250, h: 120, border: "#9ca3af" } // серый контур
             ]}
           />
      <div className="container ">
        <div className="section-heading ">
          <div className="flex justify-center">

            <div className="tag">Отзывы</div>
          </div>
          <motion.div className="section-title pt-10"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 1 }}
          >
              <h2> Что говорят наши клиенты </h2>
          </motion.div>
          
          <p className="relative z-10 section-description mt-5 ">
          Дарим скидку на паспорт отходов при заключении договора на утилизацию!
          </p>
        </div>
        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[738px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={25} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={30}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            duration={28}
          />
        </div>
      </div>
       
    </section>
  );
};
