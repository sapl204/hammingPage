import { AcmeLogo } from "./AcmeLogo"
export default function Footer(){
  return(
    <footer className="relative z-10 flex h-28 w-full items-center justify-center border-t border-white/10 bg-black">
        <AcmeLogo/>
        <h3 className="font-bold">Hamming</h3>
        
    </footer>
  )
}
