"use client"

import Image from "next/image";
import "./page.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { useRef } from "react";
import Codification from "@/components/Codification.jsx";
import Correction from "@/components/Correction";
import Footer from "@/components/Footer";
export default function Home() {
    const tSBtnContainer = useRef();
    const stretchLine = () =>{
      const tsBtn = tSBtnContainer.current.childNodes[0];
      tsBtn.style.width = "140px";
    }
  
    const shrinkLine = () =>{
        const tsBtn = tSBtnContainer.current.childNodes[0];
        tsBtn.style.width = "0px";
    }
    
  return (
    <>
      <header id="pageBanner" className="flex h-screen items-center justify-center gap-20 bg-black px-6 sm:justify-around">
        <div className="leftSideHeader">
          <h1 className="text-[clamp(4rem,11vw,9rem)] font-bold leading-[0.95] tracking-tight">
            <span className="block text-start">Hamming</span>
            <span className="block text-end">codes!</span>
          </h1>
          <div onMouseEnter={stretchLine} onMouseLeave={shrinkLine} ref={tSBtnContainer} className="relative mt-10 flex items-center justify-center">
            <hr className="absolute bottom-0 w-0 border-primary transition-all"/>
            <button aria-label="Go to codification" className="titleSectionBtn pb-4" onClick={()=> scrollTo(0, 600)}><FontAwesomeIcon icon={faArrowDown}/></button>
          </div>
        </div>
        <Image className="hidden md:block" src="/binary-code-svgrepo-com.svg" alt="" width={300} height={300}/>
      </header>
     <Codification/>
     <Correction/>
     <Footer/>
    </>
  );
}

