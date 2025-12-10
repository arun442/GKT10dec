// "use client";

// import React, { useState, useRef, useEffect } from 'react';
// import { Search, X, Menu } from 'lucide-react';
// import Image from 'next/image';
// import { useRouter } from 'next/navigation';


// interface HeaderProps {
//   activeSection: string;
// }

// const Header: React.FC<HeaderProps> = ({ activeSection }) => {
//     const router = useRouter();
//   const [isSearchOpen, setIsSearchOpen] = useState(false);
//   const [searchValue, setSearchValue] = useState('');
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const searchInputRef = useRef<HTMLInputElement>(null);

//   const getHeaderBackground = () => {
//     switch(activeSection) {
//       case 'home':
//         return 'bg-black';
//       default:
//         return 'bg-black';
//     }
//   };


//   useEffect(() => {
//     if (isSearchOpen && searchInputRef.current) {
//       searchInputRef.current.focus();
//     }
//   }, [isSearchOpen]);

//   const handleSearch = (value: string) => {
//     console.log('Search value:', value);
//   };

//   const handleSearchSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (searchValue.trim()) {
//       handleSearch(searchValue.trim());
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setSearchValue(value);
//   };

//   const handleSearchToggle = () => {
//     if (isSearchOpen && searchValue.trim()) {
//       handleSearch(searchValue.trim());
//     }
//     setIsSearchOpen(!isSearchOpen);
//     if (isSearchOpen) {
//       setSearchValue('');
//     }
//   };

//   const handleCloseSearch = () => {
//     setIsSearchOpen(false);
//     setSearchValue('');
//   };

//   return (
//     <>
//       <header className={`${getHeaderBackground()} fixed z-50 w-full font-[family-name:var(--font-poppins)] transition-colors duration-500`}>
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-24">
//           <div className="flex justify-between items-center h-20">
//             <div className="flex items-center">
//               <div className="w-40 flex h-full items-center justify-center cursor-pointer" onClick={() => router.push('/')}>
//                 <Image
//                   src={'/gkt_light.png'}
//                   alt="My Logo"
//                   width={300}
//                   height={70}
//                 />
//               </div>
//             </div>

//             <nav className={`hidden md:flex w-full justify-end space-x-8 ${isSearchOpen ? 'md:hidden lg:flex' : ''}`}>
//               {['Our story', 'Our programs', 'Career'].map((text) => (
//                 <a key={text} href="#" className="text-gray-400 px-3 py-2 text-sm font-normal hover:text-gray-300">
//                   {text}
//                 </a>
//               ))}
//             </nav>

//             <button
//               className="md:hidden text-white"
//               onClick={() => setIsMenuOpen(true)}
//             >
//               <Menu className="h-6 w-6" />
//             </button>

//             <div className="hidden md:flex items-center space-x-4 ml-5">
//               <div className="flex items-center">
//                 {isSearchOpen ? (
//                   <form onSubmit={handleSearchSubmit} className="flex items-center">
//                     <div className="relative">
//                       <input
//                         ref={searchInputRef}
//                         type="text"
//                         value={searchValue}
//                         onChange={handleInputChange}
//                         placeholder="Search..."
//                         className="w-64 pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none"
//                       />
//                       <button
//                         type="button"
//                         onClick={handleCloseSearch}
//                         className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
//                       >
//                         <X className="h-4 w-4" />
//                       </button>
//                     </div>
//                     <button type="submit" className="ml-2 text-gray-400 hover:text-gray-600 cursor-pointer">
//                       <Search className="h-5 w-5" />
//                     </button>
//                   </form>
//                 ) : (
//                   <button
//                     onClick={handleSearchToggle}
//                     className="text-gray-900 bg-[#E5E5E5] hover:text-gray-900 transition-colors duration-200 rounded-3xl px-2 py-1"
//                   >
//                     <Search className="h-5 w-5" />
//                   </button>
//                 )}
//               </div>

//               <button className="bg-white text-black px-4 py-1 rounded-lg text-sm font-medium hover:scale-105 cursor-pointer transition-colors duration-200">
//                 Login
//               </button>

//               <div className="bg-black cursor-pointer">
//                 <select defaultValue={'IND'} className="bg-black text-gray-400 cursor-pointer">
//                   <option value="IND" className='cursor-pointer'>IND</option>
//                   <option value="SGP" className='cursor-pointer'>SGP</option>
//                   <option value="UAE" className='cursor-pointer'>UAE</option>
//                   <option value="USA" className='cursor-pointer'>USA</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       <div
//         className={`fixed top-0 left-0 z-50 h-full w-64 bg-black text-white transform transition-transform duration-300 ease-in-out ${
//           isMenuOpen ? 'translate-x-0' : '-translate-x-full'
//         }`}
//       >
//         <div className="flex justify-between items-center p-4 border-b border-gray-700">
//           <span className="text-lg font-bold">Menu</span>
//           <button onClick={() => setIsMenuOpen(false)}>
//             <X className="h-6 w-6 text-white" />
//           </button>
//         </div>
//         <nav className="flex flex-col space-y-4 p-4">
//           {['Our story', 'Our presence', 'Career'].map((item) => (
//             <a key={item} href="#" className="text-white text-base hover:text-gray-300">
//               {item}
//             </a>
//           ))}
//           <button className="bg-white text-black px-4 py-1 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200 mt-4">
//             Login
//           </button>
//         </nav>
//       </div>

//       {isMenuOpen && (
//         <div
//           onClick={() => setIsMenuOpen(false)}
//           className="fixed inset-0 bg-opacity-50 z-40"
//         ></div>
//       )}


//     </>
//   );
// };

// export default Header;




"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Menu, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
    const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProgramsDropdownOpen, setIsProgramsDropdownOpen] = useState(false);
  const [isMobileProgramsOpen, setIsMobileProgramsOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const getHeaderBackground = () => {
    switch(activeSection) {
      case 'home':
        return 'bg-transparent';
      case 'consulting':
        return 'bg-[#FFFFFF] text-black';
      default:
        return 'bg-[#FFFFFF] text-black';
    }
  };

  const getHeaderTextColor = () => {
  switch(activeSection) {
    case 'home':
      return 'text-[#838383]';
    default:
      return 'text-black';
  }
};


  const getButtonColor = () => {
  switch(activeSection) {
    case 'home':
      return 'text-black bg-white';
    default:
      return ' bg-[#004881] text-white';
  }
};

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProgramsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (value: string) => {
    console.log('Search value:', value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      handleSearch(searchValue.trim());
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
  };

  const handleSearchToggle = () => {
    if (isSearchOpen && searchValue.trim()) {
      handleSearch(searchValue.trim());
    }
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) {
      setSearchValue('');
    }
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
    setSearchValue('');
  };

  const handleProgramsClick = (item: string) => {
    console.log('Selected program:', item);
    setIsProgramsDropdownOpen(false);
    // Add your navigation logic here
  };

  const handleMobileProgramsClick = (item: string) => {
    console.log('Selected mobile program:', item);
    setIsMobileProgramsOpen(false);
    // Add your navigation logic here
  };

  return (
    <>
      <header className={` ${getHeaderTextColor()} bg-transparent  fixed z-50 w-full font-[family-name:var(--font-poppins)] transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto  px-4 sm:px-6 lg:px-20">
          <div className="flex md:justify-center justify-between md:gap-2 item-center md:items-end  h-16 p-1">
            <div className="flex items-end gap-8">
              <div className=" flex h-full items-center justify-center cursor-pointer" onClick={() => router.push('/')}>
                <Image
                  src={'/gkt.png'}
                  alt="My Logo"
                  width={100}
                  height={10}
                />
              </div>
              <div className='flex '>
  <nav className={`hidden md:flex bg-[#F6F6F6] rounded-2xl gap-5  justify-start  ${isSearchOpen ? 'md:hidden lg:flex' : ''}`}>
              <a href="#" className=" relative px-3 py-2 text-sm font-normal hover:text-white group hover:bg-[#EB900C] cursor-pointer rounded-3xl ">
                Our Story
                    <span className="absolute left-2  top-10 w-[90%] h-[1px] bg-black hidden  group-hover:block"></span>

              </a>

              
               <a href="#" className=" relative group px-3 py-2 text-sm font-normal hover:text-white hover:bg-[#EB900C] cursor-pointer rounded-3xl">
                Our Offerings
                                    <span className="absolute left-2  top-10 w-[90%] h-[1px] bg-black hidden  group-hover:block"></span>

              </a>
             <a href="#" className=" relative group px-3 py-2 text-sm font-normal hover:text-white hover:bg-[#EB900C] cursor-pointer rounded-3xl">
                Our Programs
                                                    <span className="absolute left-2  top-10 w-[90%] h-[1px] bg-black hidden  group-hover:block"></span>

              </a>

              <a href="#" className="relative group px-3 py-2 text-sm font-normal hover:text-white hover:bg-[#EB900C] cursor-pointer rounded-3xl">
                Career
                                                    <span className="absolute left-2  top-10 w-[90%] h-[1px] bg-black hidden  group-hover:block"></span>

              </a>
            </nav>
</div>
            </div>
              <div className='flex gap-5 justify-between'>
 <div className="flex items-center">
                {isSearchOpen ? (
                  <form onSubmit={handleSearchSubmit} className="flex items-center">
                    <div className="relative">
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchValue}
                        onChange={handleInputChange}
                        placeholder="Search..."
                        className="w-32 md:w-56 pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleCloseSearch}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2  hover:text-gray-600 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <button type="submit" className="ml-2  hover:text-gray-600 cursor-pointer">
                      <Search className="h-5 w-5" />
                    </button>
                  </form>
                ) : (
                  <button
                    onClick={handleSearchToggle}
                    className="text-[#838383] bg-white border-1 border-[#C4C4C4] hover:text-gray-900 cursor-pointer transition-colors duration-200 rounded-full p-1"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                )}
              </div>
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
             <div className="hidden md:flex items-center space-x-4 ml-10">
             
 <div className={` cursor-pointer border-1 border-[#C4C4C4] rounded-full p-1  ${getHeaderTextColor}`}>
                <select defaultValue={'IND'} className=" cursor-pointer">
                  <option value="IND" className='cursor-pointer text-black'>IND</option>
                  <option value="SGP" className='cursor-pointer  text-black'>SGP</option>
                  <option value="UAE" className='cursor-pointer  text-black'>UAE</option>
                  <option value="USA" className='cursor-pointer  text-black'>USA</option>
                </select>
              </div>
              <button className={`px-6 bg-[#F6F6F6] py-2 text-black rounded-2xl hover:text-white hover:bg-[#EB900C]  text-sm font-medium hover:scale-105 cursor-pointer transition-colors duration-200`}>
                Login
              </button>

             
            </div>
            </div>
           
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-black text-white transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <span className="text-lg font-bold">Menu</span>
          <button onClick={() => setIsMenuOpen(false)}>
            <X className="h-6 w-6 text-white" />
          </button>
        </div>
        <nav className="flex flex-col space-y-4 p-4">
          <a href="#" className="text-white text-base hover:text-gray-300">
            Our story
          </a>
          
          <div className="relative">
            <button
              onClick={() => setIsMobileProgramsOpen(!isMobileProgramsOpen)}
              className="text-white text-base hover:text-gray-300 flex items-center justify-between w-full cursor-pointer"
            >
              <span>Our programs</span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isMobileProgramsOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isMobileProgramsOpen && (
              <div className="mt-2 ml-4 space-y-2">
                <button
                  onClick={() => handleMobileProgramsClick('Webinars')}
                  className="block text-gray-300 text-sm hover:text-white transition-colors duration-150 cursor-pointer"
                >
                  Webinars
                </button>
                <button
                  onClick={() => handleMobileProgramsClick('Schedules')}
                  className="block text-gray-300 text-sm hover:text-white transition-colors duration-150 cursor-pointer"
                >
                  Schedules
                </button>
              </div>
            )}
          </div>

          <a href="#" className="text-white text-base hover:text-gray-300">
            Career
          </a>
          
          <button className="bg-white text-black px-4 py-1 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors duration-200 mt-4">
            Login
          </button>
        </nav>
      </div>

      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
        ></div>
      )}
    </>
  );
};

export default Header;