// import React from 'react'

// const Spotlight = () => {
//   return (
//     <div className='min-h-screen flex justify-center items-center w-full bg-black text-white text-2xl'>Spotlight</div>
//   )
// }

// export default Spotlight

// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";
// import React, { useEffect, useState } from "react";
// // import Header from "../Header/Header";

// const images = [
//   {
//     src: "/spotlight/img1.png",
//     area: "img1",
//     height: 140,
//     width: 150,
//     justify: "end",
//     value:"odd"
//   },
//   {
//     src: "/spotlight/img2.png",
//     area: "img2",
//     height: 150,
//     width: 220,
//     justify: "start",
//         value:"even"

//   },
//   {
//     src: "/video/ai.mp4",
//     area: "main",
//     height: 300,
//     width: 500,
//     justify: "center",
//         value:""
//   },
//   {
//     src: "/spotlight/img3.png",
//     area: "img4",
//     height: 150,
//     width: 270,
//     justify: "end",
//         value:"odd"

//   },
//   {
//     src: "/spotlight/img4.png",
//     area: "img5",
//     height: 150,
//     width: 150,
//     justify: "start",
//         value:"even"

//   },
// ];


// interface Content {
//   title:string;
//   content:string;
// }


// const Contents: Content[]=[
//   {
//     title:"Learning designed for you, success designed by you",
//     content:"Get training tailored to YOU—level up fast, flex your skills, and turn your goals into straight-up wins. Prepared to succeed? Let's get started.",
//   },
//    {
//     title:"Ready to Level Up? Join Expert-Led Training That Powers Your Growth!",
//     content:"Learn straight from the pros, boost your skills, and turn every challenge into your next big win. Ready to unleash your abilities? Time to dive in!",
//   },
//    {
//     title:"Learning That Keeps Pace with Change",
//     content:"Our curriculum’s always updated with the latest tools, tech, and trends—so you’re never left behind. Ready to stay sharp and boss up? Let’s do this!",
//   },
// ]

// const Spotlight:React.FC = () => {
//     const [isMobile, setIsMobile] = useState(false);
//     const [activeIndex , setActiveIndex]=useState(0);

   

//      useEffect(() => {    
//         const interval = setInterval(() => {
//           setActiveIndex((prevIndex) =>
//             prevIndex === Contents.length - 1 ? 0 : prevIndex + 1
//           );
//         }, 5000);
    
//         return () => clearInterval(interval);
//       }, []);


//       useEffect(() => {
//         const handleResize = () => {
//           setIsMobile(window.innerWidth < 768);
//         };
    
//         handleResize();
//         window.addEventListener("resize", handleResize);
//         return () => window.removeEventListener("resize", handleResize);
//       }, []);


//   return (
//     <>
//       {/* <Header/> */}
//        <section className="bg-black text-white py-32 flex flex-col min-h-screen overflow-hidden justify-center items-center">
//       <div className="flex flex-col justify-center items-center w-full text-center">
//         <h2 className="text-xl md:text-xl font-medium transition-all transform ease-in duration-700">
//           {Contents[activeIndex].title}
//         </h2>
//         <p className="text-gray-200 text-base opacity-50 md:text-sm mt-2 w-10/12 md:w-8/12 ">
//           {Contents[activeIndex].content}
//         </p>
//       </div>
//       <div
//    className="grid gap-6 w-auto "
//         style={{
//           display: "grid",
//           gridTemplateAreas: `
//             "img1  main img2"
//             "img4 main img5"
//           `,
//           gridTemplateColumns: "1fr 1fr 1fr",
//           gridTemplateRows: "auto auto",
//         }}
//       >
//         {images.map((image, index) => (
//           <motion.div
//             key={index}
//             className={`${
//               image.area !== "main" ? "hidden md:flex" : "flex mt-52 w-[80%] mx-auto"
//             } justify-${image.justify} items-end mt-[2px] md:mt-[20px] xl:mt-[5px] w-60 md:w-60 xl:w-auto hover:scale-105 transition duration-400 cursor-pointer`}
//             style={{ gridArea: image.area }}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: index * 0.1 }}
//             viewport={{ once: true }}
//           >
//             <div
//               style={{
//                 width: `${image.area == "main" && isMobile ? image.width - 100 : image.width}px`,
//                 height: `${isMobile ? image.height + 150 :image.height + 10}px`,
//                 position: "relative",
//                 marginTop:`${isMobile ? "40px":""}`
//               }}
//             >
//               {
//                 image.area =="main" ? (
//                   <video
//                   src={image.src}
//                   width={image.width}
//                   height={image.height}
//                   className="rounded-2xl absolute z-20 shadow-2xl"
//                   autoPlay
//                   muted
//                   loop
//                   playsInline
//                   style={{
//                     objectFit: "cover",
//                     width: "100%",
//                     height: "100%",
//                   }}
//                 />
//                 ) : (
//                      <Image
//                 src={image.src}
//                 alt={`AI Image ${index + 1}`}
//                 objectFit="contain"
//                 width={image.width}
//                 height={image.height}
//                 style={{
//                   width: `${image.width}px`,
//                   height: `${image.height}px`,
//                 }}
//                 // className={`rounded-2xl absolute z-10 ${image.value == "even" ? "-ml-10" : "ml-10"}`}
//                  className={`rounded-2xl`}

//               />
//                 )
//               }
           
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//     </>
   
//   );
// };

// export default Spotlight;

// "use client";

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FiArrowLeftCircle } from "react-icons/fi";
 

// const services = [
//   {
//     id: 1,
//     title: "Learning designed for you, success designed by you",
//     description:
//       "Get training tailored to YOU—level up fast, flex your skills, and turn your goals into straight-up wins. Prepared to succeed? Let's get started.",
//     detail:
//       "",
//     image: "/Consulting/outsourcing/support1.png",
//     color: "from-blue-500 to-purple-600",
//   },
//   {
//     id: 2,
//     title: "Ready to Level Up? Join Expert-Led Training That Powers Your Growth!",
//     description:"Learn straight from the pros, boost your skills, and turn every challenge into your next big win. Ready to unleash your abilities? Time to dive in!",
//     detail:"",
//     image: "/Consulting/outsourcing/end1.png",
//     color: "from-cyan-500 to-blue-600",
//   },
//   {
//     id: 3,
//     title: "Learning That Keeps Pace with Change",
//     description:"Our curriculum’s always updated with the latest tools, tech, and trends—so you’re never left behind. Ready to stay sharp and boss up? Let’s do this!",
//     detail:"",
//     image: "/Consulting/outsourcing/workforce1.png",
//     color: "from-cyan-500 to-blue-600",
//   },
// ];

// const Spotlight = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);

//   const ROTATION_INTERVAL = 4000;

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener("resize", checkMobile);
//     return () => window.removeEventListener("resize", checkMobile);
//   },[]);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % services.length);
//     }, ROTATION_INTERVAL);

//     return () => clearInterval(timer);
//   }, []);

 
//   if (isMobile) {
//     return (
//       <div className="relative w-full bg-white py-10">
//         {/* <div className="px-4 mb-8">
//           <p className="text-blue-900 text-xl font-semibold">Outsourcing</p>
//         </div> */}

//         <div className="relative flex flex-col items-center">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={activeIndex}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.5 }}
//               className="w-[90%] bg-white rounded-lg border border-gray-100 mb-8 p-4"
//             >
//               <img
//                 src={services[activeIndex].image}
//                 alt={services[activeIndex].title}
//                 className="w-full h-48 object-cover rounded-md mb-4"
//               />
//               <h3 className="text-lg text-center font-semibold text-gray-900 mb-2">
//                 {services[activeIndex].title}
//               </h3>
//               <p className="text-gray-600 text-sm mb-2 text-justify">
//                 {services[activeIndex].description}
//               </p>
//               <p className="text-gray-600 text-sm text-justify">
//                 {services[activeIndex].detail}
//               </p>
//             </motion.div>
//           </AnimatePresence>

//           <div className="flex gap-2 mt-4">
//             {services.map((_, idx) => (
//               <button
//                 key={idx}
//                 onClick={() => setActiveIndex(idx)}
//                 className={`h-2 rounded-full transition-all ${
//                   idx === activeIndex ? "w-8 bg-blue-900" : "w-2 bg-gray-300"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Calculate rotation angle based on active index (clockwise direction)
//   const rotationAngle = activeIndex * (360 / services.length);

//   return (
//     <div className="relative w-full min-h-screen py-10 bg-white">
//             {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#ccc_0px,transparent_1px),linear-gradient(to_bottom,#ccc_0px,transparent_1px)] bg-[size:32px_32px] opacity-50 pointer-events-none z-0" /> */}
//                         <div className="absolute inset-0 bg-[linear-gradient(to_right,#ccc_2px,transparent_3px),linear-gradient(to_bottom,#ccc_1px,transparent_3px)] bg-[size:50px_40px] opacity-10 pointer-events-none z-0" />


//       <div className="relative flex w-full min-h-screen">
   
//       </div>
//     </div>
//   );
// };

// export default Spotlight;
'use client';

import { useEffect, useState } from 'react';

export default function Spotlight() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 md:p-8 overflow-hidden">
                             <div className="absolute inset-0 bg-[linear-gradient(to_right,#ccc_2px,transparent_3px),linear-gradient(to_bottom,#ccc_1px,transparent_3px)] bg-[size:50px_40px] opacity-10 pointer-events-none z-0" />

      <div className="relative w-full max-w-7xl mx-auto">
        {/* Top Left Image - Animated */}
        <div 
          className={`absolute -top-30 md:top-10 left-10 md:left-30  w-40 h-40 sm:w-48 sm:h-48 md:w-44 md:h-64 rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-1000 ease-out hover:scale-105 hover:rotate-2 hover:shadow-3xl z-0 ${
            isVisible ? 'translate-y-0 translate-x-0 opacity-100' : '-translate-y-full -translate-x-full opacity-0'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <img
            src="/spotlight/spotlightimg4.png"
            alt="Person with robot"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Top Right Image - Animated */}
        <div 
          className={`absolute hidden md:block top-10 right-30 w-40 h-36 sm:w-48 sm:h-40 md:w-54 md:h-30 rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-1000 ease-out hover:scale-105 hover:-rotate-2 hover:shadow-3xl z-0 ${
            isVisible ? 'translate-y-0 translate-x-0 opacity-100' : '-translate-y-full translate-x-full opacity-0'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <img
            src="/spotlight/spotlightimg2.png"
            alt="Person at computer"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Bottom Left Image - Animated */}
        <div 
          className={`absolute hidden md:block -bottom-2 left-2/7 w-36 h-32 sm:w-44 sm:h-40 md:w-54 md:h-30 rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-1000 ease-out hover:scale-105 hover:-rotate-1 hover:shadow-3xl z-0 ${
            isVisible ? 'translate-y-0 -translate-x-12 opacity-100' : 'translate-y-full -translate-x-full opacity-0'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <img
            src="/spotlight/spotlightimg1.png"
            alt="Team collaboration"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Bottom Right Image - Animated */}
        <div 
          className={`absolute -bottom-30 md:-bottom-10 right-10 md:right-40 w-48 h-40 sm:w-56 sm:h-48 md:w-72 md:h-40 rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-1000 ease-out hover:scale-105 hover:rotate-1 hover:shadow-3xl z-0 ${
            isVisible ? 'translate-y-0 translate-x-0 opacity-100' : 'translate-y-full translate-x-full opacity-0'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          <img
            src="/spotlight/spotlightimg3.png"
            alt="Robot assistant"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Central Content */}
        <div className="relative z-10 text-center py-20 md:py-32 px-4">
          {/* Animated Curved Line Decoration */}
         <div 
            className={`absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl pointer-events-none transition-all duration-1000 ${
              isVisible ? 'opacity-80 scale-100' : 'opacity-0 scale-75'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            <svg
            suppressHydrationWarning
              viewBox="0 0 800 350"
              className="w-full h-auto animate-draw"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="50%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              {/* Curved line path */}
              <path
                d="M 120 180 Q 200 90, 400 140 T 680 180"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                className="animate-dash"
              />
              {/* Ellipse/Circle around "Learning designed" */}
         <ellipse
  cx="200"
  cy="200"
  rx="150"
  ry="50"
  transform="rotate(-15 260 120)"
  stroke="#f59e0b"
  strokeWidth="2.5"
  fill="none"
  className="animate-ellipse hidden md:block"
  // style={{ animationDelay: "3s" }}   // START AFTER DASH FINISHES
/>


            </svg>
          </div>

          {/* Text Content with Animations */}
          <div className="relative">
            <h1 
              className={`text-5xl font-medium text-[#7B7B7B] mb-3 md:mb-4 transition-all duration-1000 transform ${
                isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: '1200ms' }}
            >
              <span className="inline-block hover:text-blue-600 transition-colors duration-300">Learning</span>{' '}
              <span className="inline-block hover:text-purple-600 transition-colors duration-300">designed</span>{' '}
              <span className="inline-block hover:text-pink-600 transition-colors duration-300">for</span>{' '}
              <span className="inline-block hover:text-orange-600 transition-colors duration-300">you</span>
            </h1>
            
            <h2 
              className={`text-5xl font-medium text-[#7B7B7B] mb-6 md:mb-8 transition-all duration-1000 transform ${
                isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: '1400ms' }}
            >
              <span className="inline-block hover:text-green-600 transition-colors duration-300">Success</span>{' '}
              <span className="inline-block hover:text-blue-600 transition-colors duration-300">designed</span>{' '}
              <span className="inline-block hover:text-indigo-600 transition-colors duration-300">by</span>{' '}
              <span className="inline-block hover:text-purple-600 transition-colors duration-300">you</span>
            </h2>
            
            <p 
              className={`text-md text-gray-600 max-w-2xl mx-auto leading-relaxed px-4 transition-all duration-1000 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: '1600ms' }}
            >
              Craft high-quality content in seconds using AI. Just type your topic
              <br className="hidden sm:block" />
              let Samwri do the magic.
            </p>

           
          </div>
        </div>

        {/* Floating Elements Animation */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-purple-400 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-pink-400 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-orange-400 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
        </div>
      </div>

      {/* Custom Styles for Animations */}
     <style jsx>{`
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
      opacity: 0.3;
    }
    50% {
      transform: translateY(-20px);
      opacity: 0.6;
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: 0, 1000;
    }
    100% {
      stroke-dasharray: 1000, 1000;
    }
  }

  @keyframes ellipseAnim {
    0%, 100% {
      transform: rotate(-15deg) scale(1);
    }
    50% {
      transform: rotate(-17deg) scale(1.05);
    }
  }

  .animate-float {
    animation: float 3s ease-in-out infinite;
  }

  .animate-dash {
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
    animation: dash 2s ease-in-out forwards;
    animation-delay: 1s;
  }

  .animate-ellipse {
    animation: ellipseAnim 3s ease-in-out infinite;
  }
`}</style>

    </div>
  );
}