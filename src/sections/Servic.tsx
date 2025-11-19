'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from "next/link";

// Определяем тип для статьи
interface Article {
  id: number;
  title: string;
  image: string;
  description: string;
  fullText: string;
  date: string;
}

// Данные для статей
const articlesData: Article[] = [
  {
    id: 1,
    title: "Утилизация Медицинских отходов.",
    image: "/images/gardG.png",
    description: "Медицинские отходы.",
    fullText: "Утилизация опасных отходов.Мы – профессионалы по обращению с опасными отходами. Специализированный транспорт, опытные сотрудники, утилизация и обезвреживание на лицензированных предприятиях и полная экологическая отчетность.Будьте уверены в правильной утилизации ваших отходов!Оставьте заявку на индивидуальный расчет и получите скидку на разработку паспорта на отходы!",
    date: "Л020-00113-77/001"
  },
  {
    id: 2,
    title: "Утилизация отходов 5 класса",
    image: "/images/гарбидж.png", 
    description: "Опасные отходы",
    fullText: "Отходы 5 класса опасности не вызывают непоправимого ущерба окружающей среды в отличие от веществ 1–4 класса. Однако такое большое количество отходов, которое производит человек, не может перерабатываться естественным путем, что приводит к нарушению экологического баланса.",
    date: "Л020-00113-77/001"
  },
  {
    id: 3,
    title: "Утилизация биологических отходов",
    image: "/images/garb2.png", 
    description: "Биологические отходы",
    fullText: "Биологические отходы — остатки животноводческой, ветеринарной, лабораторной деятельности. Отходы содержать инфекционные заболевания или быть носителями опасных вирусов, поэтому утилизация биоотходов контролируется законодательством.",
    date: "Л020-00113-77/001"
  },
  {
    id: 4,
    title: "Утилизация промышленных отходов",
    image: "/images/garb07.png", 
   description: "Промышленные отходы",
    fullText: "Сэкономьте до 300 000 рублей на штрафах с помощью правильной утилизации отходов производства. Для этого у нас есть собственное оборудование и вся разрешительная документация.",
    date: "Л020-00113-77/001"
  },
   {
    id: 5,
    title: "Утилизация просроченной продукции",
    image: "/images/garbeat.png", 
    description: "просроченная продукция",
    fullText: "Сэкономьте до 250 000 рублей на штрафах с помощью правильной утилизации просроченных продуктов питания и отходов. Для этого у нас есть специалист химик, выезжающий на объект,  вся разрешительная документация.",
    date: "Л020-00113-77/001"
  },
  {
    id: 6,
    title: "Вывоз и утилизация неликвидной продукции",
    image: "/images/garb5.png", 
    description: "Новые тенденции и технологии ",
    fullText: "Сэкономьте до 300 000 рублей на штрафах с помощью правильной утилизации неликвидной продукции. Для этого у нас есть собственное оборудование и вся разрешительная документация.",
    date: "Л020-00113-77/001"
  },
   {
    id: 7,
    title: "Утилизация оргтехники",
    image: "/images/garb4.png", 
   description: "Утилизация оргтехники",
    fullText: "Все предметы офисной техники состоят из металлических и пластиковых элементов, которые долго разлагаются. При изготовлении многих агрегатов используются вредные для окружающей среды и человека вещества, такие как свинец и мышьяк. Особо опасными являются картриджи для принтеров, которые содержат остатки токсичной краски и тонеров. Поэтому утилизация оргтехники должна организовано выполняться специализированными фирмами.⚠️ Мы не принимаем оргтехнику бесплатно.",
    date: "Л020-00113-77/001"
  },
  {
    id: 8,
    title: "Утилизация химических отходов",
    image: "/images/garb000.png", 
    description: "Химические отходы",
    fullText: "Сэкономьте до 300 000 рублей на штрафах с помощью правильной утилизации лабораторных отходов и любых химических отходов. Для этого у нас есть специалист химик, выезжающий на объект, собственное оборудование, вся разрешительная документация. ",
    date: "Л020-00113-77/001"
  },
  {
    id: 9,
    title: "Вывоз и утилизация оборудования",
    image: "/images/garb5.png", 
    description: "Утилизация оборудования",
    fullText: "Сэкономьте до 300 000 рублей на штрафах с помощью правильной утилизации оборудования. Для этого у нас есть собственное оборудование и вся разрешительная документация. ",
    date:  "Л020-00113-77/001"
  },
  // Добавьте остальные 7 статей по аналогии
];

export default function ArticlesGallery() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const handleImageClick = (article: Article) => {
    setSelectedArticle(article);
  };

  const handleCloseModal = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 pt-20 relative z-50 ">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-[#6B8E23] mb-8">Что мы утилизируем</h1>
        <p className="text-xl font-bold text-center text-[#cd5700] mb-8"> Занимаемся утилизацией опасных отходов по 10 различным направлениям.</p>
        
        {/* Сетка карточек */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articlesData.map((article) => (
            <div 
              key={article.id}
              className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition-all duration-300 hover:shadow-xl"
              onClick={() => handleImageClick(article)}
            >
              <div className="overflow-hidden rounded-t-xl">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                />
              </div>
              
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {article.description}
                </p>
                <span className="text-xs text-gray-500">{article.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Модальное окно с полной статьей */}
        {selectedArticle && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={handleCloseModal}
          >
            <div 
              className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <Image
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  width={800}
                  height={400}
                  className="w-full h-64 lg:h-80 object-cover rounded-t-2xl"
                />
                <button
                  onClick={handleCloseModal}
                  className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                >
                  ×
                </button>
              </div>
              
              <div  onClick={handleCloseModal} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 pr-4">
                    {selectedArticle.title}
                  </h2>
                  <span className="text-sm text-gray-500 whitespace-nowrap">
                    {selectedArticle.date}
                  </span>
                </div>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    {selectedArticle.fullText}
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    Оставьте заявку <button  className="bg-[#6B8E23]  text-white px-4  rounded-lg font-medium inline-flex align-items justify-center tracking-tight"><a href="/telefon"  target="_blank" rel="noopener noreferrer"> Здесь </a></button> Мы свяжемся с вами и расскажем подробнее о всех видах услуг!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}