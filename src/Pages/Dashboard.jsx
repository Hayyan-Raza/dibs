import { useState } from "react"
import Feed from '../Components/Feed'
import Navbar from '../Components/Navbar'
import { useModal } from '../hooks/useModal';
import CreatePostModal from "../Components/CreatePostModal";


export default function Dashboard(){
    const { isOpen, openModal, closeModal } = useModal();
    

    return(
        <>
        
            <Navbar onOpenModal={openModal} />
            <Feed/>
          {isOpen && <CreatePostModal onClose={closeModal} />}
        
        </>
    )
}


