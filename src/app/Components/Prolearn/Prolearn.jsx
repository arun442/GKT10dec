import React, { useState, useEffect } from "react";
import Image from "next/image";
import course1 from "../../../../public/Courses/course1.png";
import course2 from "../../../../public/Courses/course2.png";
import course3 from "../../../../public/Courses/course3.png";
import course4 from "../../../../public/Courses/course4.png";
import { ChevronsLeft, ChevronsRight } from "lucide-react";

export default function Prolearn() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  const [coursecard, setcoursecard] = useState([
    {
      Title: "Prompt Engineering for GEN AI",
      Description: 'Lorem ipsum dolor sit amet, contetur adipiscing elit, sed do eiusmod tempor incididunt ut labo',
      Code: "GKT012",
      Duration: "6 hrs",
      Imageurl: course1,
    },
    {
      Title: "Building AI Application With Large Language Model",
      Description: 'Lorem ipsum dolor sit amet, contetur adipiscing elit, sed do eiusmod tempor incididunt ut labo',
      Code: "GKT012",
      Duration: "6 hrs",
      Imageurl: course2,
    },
    {
      Title: "Langchain for Business",
      Description: 'Lorem ipsum dolor sit amet, contetur adipiscing elit, sed do eiusmod tempor incididunt ut labo',
      Code: "GKT012",
      Duration: "6 hrs",
      Imageurl: course3,
    },
    {
      Title: "Empowering Semantic Search with LLM",
      Description: 'Lorem ipsum dolor sit amet, contetur adipiscing elit, sed do eiusmod tempor incididunt ut labo',
      Code: "GKT012",
      Duration: "6 hrs",
      Imageurl: course4,
    },
    {
      Title: "Building AI Application With Large Language Model",
      Description: 'Lorem ipsum dolor sit amet, contetur adipiscing elit, sed do eiusmod tempor incididunt ut labo',
      Code: "GKT012",
      Duration: "6 hrs",
      Imageurl: course2,
    },
    {
      Title: "Prompt Engineering for GEN AI",
      Description: 'Lorem ipsum dolor sit amet, contetur adipiscing elit, sed do eiusmod tempor incididunt ut labo',
      Code: "GKT012",
      Duration: "6 hrs",
      Imageurl: course1,
    },
    {
      Title: "Empowering Semantic Search with LLM",
      Description: 'Lorem ipsum dolor sit amet, contetur adipiscing elit, sed do eiusmod tempor incididunt ut labo',
      Code: "GKT012",
      Duration: "6 hrs",
      Imageurl: course4,
    },
    {
      Title: "Langchain for Business",
      Description: 'Lorem ipsum dolor sit amet, contetur adipiscing elit, sed do eiusmod tempor incididunt ut labo',
      Code: "GKT012",
      Duration: "6 hrs",
      Imageurl: course3,
    },
  ]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
      setCurrentIndex(0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, coursecard.length - visibleCards);

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(prev + visibleCards, maxIndex));
  };

  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(prev - visibleCards, 0));
  };

  const translateX = -(currentIndex * (100 / visibleCards));
  const totalSlides = Math.ceil(coursecard.length / visibleCards);

  return (
    <div className="relative w-full z-10 bg-[#F6F6F9] px-4 md:px-20 lg:px-40 py-10">
      <div className="mb-6">
        <span className="inline-block px-4 py-2 text-orange-500 shadow-md bg-white rounded-full text-sm font-light">
          Pro Learn
        </span>
      </div>

      <div className="relative w-full flex flex-col justify-center items-center z-10">
        {/* Slider Container */}
        <div className="relative w-full p-2">
          <div className="overflow-hidden p-2">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(${translateX}%)` }}
            >
              {coursecard.map((card, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-2 md:px-3"
                  style={{ width: `${100 / visibleCards}%` }}
                >
                  <div className="flex flex-col justify-between items-center h-full p-2 bg-white rounded-xl  transform duration-700 hover:scale-105 cursor-pointer transition">
                    <div className="w-full h-32 relative">
                      <Image
                        src={card.Imageurl}
                        alt={card.Title}
                        fill
                        className="object-cover rounded-xl"
                      />
                    </div>
                    <div className="flex justify-between w-full p-3 text-[10px] text-gray-700">
                      <span>{card.Code}</span>
                      <span className="flex gap-1">
                        <Image
                          src="/duration.svg"
                          height={10}
                          width={16}
                          alt="duration_icon"
                        />
                        {card.Duration}
                      </span>
                    </div>
                    <div className="text-start font-normal w-full pl-3 pt-1 pb-3 pr-3 text-black text-md">
                      {card.Title}
                    </div>
                    <div className="text-start font-light w-full pl-3 pt-1 pb-3 pr-3 text-black text-[10px]">
                      {card.Description}
                    </div>

                    <div className="flex flex-col w-full">
                      <div className="w-full h-px border-b-2 border-b-black [border-image:repeating-linear-gradient(to_right,black_0,black_10px,transparent_4px,transparent_20px)_1]" />
                      <div className="w-full flex justify-start items-end relative bottom-0">
                        <button className="mt-2 mb-2 px-4 md:px-10 py-2 rounded-full cursor-pointer bg-[#EB900C] hover:bg-[#d68009] text-white transition-colors text-sm">
                          Get Started
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

<div
  onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-6  text-orange-500 rounded-full p-2 md:p-2 cursor-pointer transition-all duration-300 z-10  ${
              currentIndex === 0
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:bg-orange-600 hover:scale-110 hover:text-white'
            }`}
             >
              <ChevronsLeft />
              </div>
      

<div
 onClick={handleNext}
            disabled={currentIndex >= maxIndex}
             className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-6 text-orange-500 rounded-full p-2 md:p-2 cursor-pointer transition-all duration-300 z-10 ${
              currentIndex >= maxIndex
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:bg-orange-600 hover:scale-110 hover:text-white'
            }`}
             >
              <ChevronsRight />
              </div>
    
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx * visibleCards)}
              className={`h-2 rounded-full transition-all duration-300 ${
                Math.floor(currentIndex / visibleCards) === idx
                  ? 'bg-[#EB900C] w-8'
                  : 'bg-gray-300 w-2 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}