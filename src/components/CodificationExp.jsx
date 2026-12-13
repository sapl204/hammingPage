import { Modal,ModalContent, ModalBody, ModalHeader, ModalFooter, Button } from "@heroui/react" 
import Formula from "./Formula"
export default function CodificationExp(props){
  return(
    <>
      <Modal isOpen = {props.isOpen} onOpenChange = {props.onOpenChange} backdrop="blur" placement="center" size="lg" scrollBehavior="inside" motionProps={{variants: {
            enter: {
              opacity: 1,
              transition: {
                duration: 0.5,
              },
            },
            exit: {
              opacity: 0,
              transition: {
                duration: 0.5,
              },
            },
          }}}>
        <ModalContent className="border border-white/15 bg-black">
          {(onClose)=>(
            <>
              {console.log(props.isOpen)}
              <ModalHeader className="flex justify-center items-center flex-col gap-1"> {props.title}</ModalHeader>
              <ModalBody>
                  <Formula content={props.content}/>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>Close</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  )
}
