import { multiply } from "mathjs";
import MagicButton from "./MagicButton";
import { useCallback } from "react";
import { Button, Tooltip, useDisclosure } from "@heroui/react";
import CodificationExp from "./CodificationExp";
export default function Correction(){
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const correction = e =>{
      const code = e.target.parentNode.firstChild.nextSibling.value
      if (code.length < 7) return;
      const codeArray = code.split("").map(x => parseInt(x));
      for( let i of codeArray){
        if (isNaN(i) || i > 1){
          return;
        } 
      }
      const parityCheck = [[0,0,0,1,1,1,1],
                           [0,1,1,0,0,1,1],
                           [1,0,1,0,1,0,1]]
      const syndrome = multiply(parityCheck, codeArray).map(x => x%2==0 ? x = 0 : x = 1);
      const syndromeString = syndrome.map(x => String(x)).join("");
      if(syndromeString == "000" ){
        e.target.nextSibling.firstChild.innerHTML = "There are not any error";
        window.scrollTo(0, 1600);
      }
      else{
        const bit = parseInt(syndromeString, 2);
        const correction = codeArray.map((x, index) =>{
         if(index == bit - 1){
           return x == 1 ? x = 0 : x = 1
         }else{
           return x;
         } 
        })
        e.target.nextSibling.firstChild.innerHTML = "Correction here Sir: ";
        e.target.nextSibling.nextSibling.innerHTML = correction.join("");
        window.scrollTo(0, 1600);
        setTimeout(()=>{
          e.target.nextSibling.nextSibling.nextSibling.classList.replace("top-24", "top-0")
        }, 1000)

      }
      
     }

     const correctionResultContainer = useCallback(node =>{
       window.addEventListener("scroll", () =>{
         if(window.scrollY >= 800) node.lastChild.classList.replace("w-0", "w-full")
         else node.lastChild.classList.replace("w-full", "w-0")
       })
     }, [])

     const content = " We take the codification of the word \\(\\textbf{w}\\), which we'll call \\(\\textbf{w}^*\\), we'll take the parity check matrix \\(H_3\\). If \\(\\textbf{w}^*H_3^t = \\textbf{0}\\), \\(\\textbf{w}^*\\) ain't have any error. On the other hand, if \\(\\textbf{w}^*H_3^t = \\omega\\), where \\(\\omega \\neq \\textbf{0}\\) then the word has an error. if we convert \\(\\omega\\) from binary to decimal, we obtain the position in the vector where it's the error in \\(\\textbf{w}^*\\), since we're in \\(\\mathbb{F}_2\\), is easy correct the error. The Hamming code can fix only one error.  "
  return(
    <>
      <section id="correction" className="relative z-10 flex h-fit min-h-[44rem] flex-col items-center justify-center border-t border-danger/60 bg-black bg-[radial-gradient(ellipse_at_top,rgba(243,18,96,0.14),transparent_60%)] px-4 pt-16">
        <p className="mb-10 text-center text-3xl font-bold sm:text-5xl">Correct it!!</p>
        <input maxLength={7} aria-label="7-bit word to correct" onBlur={e => e.target.classList.replace("opacity-full", "opacity-50")}  onFocus={e => e.target.classList.replace("opacity-50", "opacity-full") }
          className="codeword opacity-50"/>
        <MagicButton event = {correction} content="Finish Him!!"/>
        <div ref={correctionResultContainer} className="mt-4 text-center">
          <h3 className="mb-2 text-lg text-white/70 sm:text-2xl"></h3>
          <hr className="m-auto w-0 border-danger transition-all delay-200"/>
        </div>
        <p className="mt-4 font-mono text-3xl tracking-[0.35em] sm:text-5xl"></p>
        <div className="relative top-24 flex w-full justify-end transition-all">
          <Tooltip showArrow content={<p className="font-bold">Click me to know what's happening</p>}>
            <Button onPress={onOpen} aria-label="How correction works" variant="bordered" disableRipple
              className="mb-10 mr-10 h-11 w-11 min-w-0 rounded-full border border-white/60 p-0 text-lg font-bold text-white hover:bg-white hover:text-black sm:mr-40">?</Button>
          </Tooltip>
        </div>
        <CodificationExp isOpen = {isOpen} onOpenChange={onOpenChange} content={content} title="Correction" />
        
      </section>
    </>
  )
}
