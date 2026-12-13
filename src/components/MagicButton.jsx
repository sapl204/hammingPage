import { Button } from "@heroui/react"

export default function MagicButton(props){
  return(
   <>
     <Button onClick={props.event} disableRipple
       className="mb-5 mt-10 h-12 rounded-full border border-white bg-transparent px-12 text-lg font-bold text-white transition-colors hover:bg-white hover:text-black">{props.content}</Button>
   </> 
  )
}
