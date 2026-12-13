"use client"
import { multiply } from "mathjs";
import { useRef, useCallback } from "react";
import { Button, Tooltip, useDisclosure } from "@heroui/react";
import InputsGroup from "./InputsGroup";
import CodificationExp from "./CodificationExp";
import MagicButton from "./MagicButton"; 
export default function Codification(){
  const inputContainer = useRef();
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const codificateHamming = e => {
    const binary = [];
    const generatorMatrix = [[1,0,0,0,0,1,1],
                                [0,1,0,0,1,0,1],
                                [0,0,1,0,1,1,0],
                                [0,0,0,1,1,1,1]];
    for(let i of inputContainer.current.childNodes){
      if(isNaN(parseInt(i.value)) || parseInt(i.value) > 1 ){
        i.classList.add("bg-danger");
        continue;
      }else i.classList.remove("bg-danger");
      binary.push(parseInt(i.value))
    }
    try{
        const matrixCodificated = multiply(binary, generatorMatrix).map(x => x%2 == 0 ? x=0 : x=1);
        let matrixCodificatedString = "";
        matrixCodificated.map(x => {
            matrixCodificatedString += x;
        })
        e.target.nextSibling.firstChild.innerHTML = "Your [7,4]-Hamming Binary Code: "
        e.target.nextSibling.nextSibling.innerHTML = matrixCodificatedString;   
        window.scrollTo(0, 800);
        setTimeout(()=>{
          e.target.nextSibling.nextSibling.nextSibling.classList.replace("top-24", "top-0")
        }, 1000)
      
    }catch(e){
      console.log("an error have ocurred");
    }
}
  const codificateResultContainer = useCallback(node =>{
    window.addEventListener("scroll", ()=>{
      if(window.scrollY >= 400) node.lastChild.classList.replace("w-0", "w-full")
      else node.lastChild.classList.replace("w-full", "w-0")
    })
  },[])
  const content = `To codificate we just take the given word \\(\\textbf{w} \\in \\mathbb{F}_2^4\\) and multiply it with the generator matrix \\(G\\) from the Hamming binary code \\(\\mathscr{H}_3.\\) That matrix is 
  $$G = \\left( \\begin{array}{cccc|ccc}
     1 & 0 & 0 & 0 & 0 & 1 & 1 \\\\
     0 & 1 & 0 & 0 & 1 & 0 & 1 \\\\
     0 & 0 & 1 & 0 & 1 & 1 & 0 \\\\
     0 & 0 & 0 & 1 & 1 & 1 & 1   
     \\end{array} \\right)$$`
  return(
     <>
        <section id="codification" className="flex h-fit min-h-[44rem] flex-col items-center justify-center border-t border-primary/60 bg-black bg-[radial-gradient(ellipse_at_top,rgba(0,111,238,0.16),transparent_60%)] px-4 pt-16">
          <h2 className="mb-10 text-center text-3xl font-bold sm:text-5xl">Codificate your binary Code:</h2>
          <InputsGroup inputsQuantity={5} refer = {inputContainer}/>
          <MagicButton event={codificateHamming} content="Shoot!!"/>
          <div ref={codificateResultContainer} className="mt-4 text-center">
            <h3 className="mb-2 text-lg text-white/70 sm:text-2xl"></h3>
            <hr className="m-auto w-0 border-primary transition-all delay-200"/>
          </div>
          <p className="mt-4 font-mono text-3xl tracking-[0.35em] sm:text-5xl"></p>
          <div className="relative top-24 flex w-full justify-end transition-all">
            <Tooltip showArrow content={<p className="font-bold">Click me to know what's happening</p>}>
              <Button onPress={onOpen} aria-label="How codification works" variant="bordered" disableRipple
              className="mb-10 mr-10 h-11 w-11 min-w-0 rounded-full border border-white/60 p-0 text-lg font-bold text-white hover:bg-white hover:text-black sm:mr-40">?</Button>
            </Tooltip>
          </div>
          <CodificationExp isOpen = {isOpen} onOpenChange={onOpenChange} content={content} title="Codification" />
        </section>
     </>   
  );
}
