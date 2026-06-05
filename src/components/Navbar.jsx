import {useState} from 'react'
import {Menu , X , House  , User , Code , Phone , Zap , FileUser} from 'lucide-react'
import { motion } from 'framer-motion'

export default function Navbar() {
    const [isOpen , setIsOpen] = useState(false)
    const navLinks = [
         { name: "Home", icon: House },
          { name: "About", icon: User },
          { name: "Services", icon: Zap },
         { name: "Projects", icon: Code },
          { name: "Contact", icon: Phone },
          { name: "Resume", icon: FileUser },

    ]
    const [active , setActive] = useState("Home")
  return (
    <>
<header className='fixed top-6  left-0 z-50 w-full px-2'>
<nav className='bg-[#e1e2dc]   rounded-full max-w-5xl mx-auto px-8 py-4  flex  flex-row justify-between items-center'>
<div className="text-[1.5rem] font-bold text-[#d47e54]    font-['Poppins'] tracking-wide ">Tehreem Inam </div>
<ul className="hidden items-center gap-1 md:flex">
  {navLinks.map((link) => {
    const Icon = link.icon;

    return (
      <li key={link.name}>
        <button
          onClick={() => setActive(link.name)}
          className={`
            flex items-center gap-2
            rounded-full
            px-3 py-2
            text-sm font-medium
            transition-all duration-300
            ${
              active === link.name
                ? "bg-[#344635] text-white"
                : "text-[#5E7065] hover:bg-[#d7d8d1] hover:text-black"
            }
          `}
        >
          <Icon size={15} />
          <span>{link.name}</span>
        </button>
      </li>
    );
  })}
</ul>
 {/* <button className="hidden rounded-full bg-black px-5 py-2 text-sm font-medium text-white transition hover:scale-105 md:block">
          Hire Me
        </button> */}
        <button onClick={()=> setIsOpen(!isOpen)}  className='md:hidden'>
            {isOpen ? (<X className='w-6 h-6'/>) : (<Menu className='w-6 h-6'/>)}
        </button>
</nav>
{isOpen && (
  <div className="mx-auto mt-3 max-w-md rounded-3xl bg-[#e1e2dc] p-4 shadow-xl md:hidden">
    <ul className="flex flex-col gap-3">
      {navLinks.map((link) => {
        const Icon = link.icon;

        return (
          <li key={link.name}>
            <button
              onClick={() => {
                setActive(link.name);
                setIsOpen(false);
              }}
              className={`
                relative
                w-full
                flex items-center gap-3
                rounded-full
                px-5 py-4
                text-base font-medium
                transition-all duration-300
                hover:scale-[1.02]
                ${
                  active === link.name
                    ? "text-white"
                    : "text-[#5E7065] hover:bg-[#d3d4ce]"
                }
              `}
            >
              {active === link.name && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 rounded-full bg-[#344635]"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                  }}
                />
              )}

              <Icon
                size={20}
                className="relative z-10 flex-shrink-0"
              />

              <span className="relative z-10">
                {link.name}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  </div>
)}
</header> 
</> )
}
