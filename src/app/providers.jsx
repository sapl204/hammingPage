"use client";

import { HeroUIProvider } from "@heroui/react";
import { MathJaxContext } from "better-react-mathjax";

export function Providers({children}){
  return(
    <>
      <HeroUIProvider> <MathJaxContext>{children}</MathJaxContext></HeroUIProvider>
    </>
  )
}
