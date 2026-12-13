"use client"
import { useState, useEffect } from "react"

export default function InputsGroup(props){
  const next = e =>{ 
    if(!isNaN(parseInt(e.target.value)) && e.target.nextSibling != undefined){
      e.target.classList.contains("bg-danger") ? e.target.classList.remove("bg-danger") : null
      e.target.nextSibling.focus()
    }else if(isNaN(parseInt(e.target.value))){
      return;
    }else{
      e.target.parentNode.firstChild.focus();
    }
  }
  const [inputs, setInputs] = useState([<input key="bit-0" maxLength={1} onFocus={e => e.target.classList.replace("opacity-50", "opacity-full")}
     onBlur={e => e.target.value == "" ? e.target.classList.replace("opacity-full", "opacity-50") : null}
     onChange={next} className="bit-cell opacity-50"/> ]);
  const [counter, setCounter] = useState(1);
  useEffect(() =>{
    if(counter < props.inputsQuantity-1){
          setInputs(e => [...e, <input key={`bit-${e.length}`} maxLength={1} onFocus={e => e.target.classList.replace("opacity-50", "opacity-full")}
              onBlur={e => e.target.value == "" ? e.target.classList.replace("opacity-full", "opacity-50") : null}
              onChange={next} className="bit-cell opacity-50"/>])
          setCounter(counter + 1);
    }else{
      return;
    }
  }
   
  , [counter])
  return(
    <>
      <div ref={props.refer} className="flex justify-center gap-3 sm:gap-6">
        {inputs}    
      </div>
    </>
  )  
}
