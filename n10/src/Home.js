import React,{useContext} from 'react'
import {FaBars} from 'react-icons/fa';
import { AppContext } from './context';
import { useGlobalContext } from './context';


function Home() {
     
     const data = useGlobalContext();
     const handleSideBar = () => {
          if (data.open){
               data.closeSidebar();
          }
          else{
               data.openSidebar();
          }
     }
     

     return (
          <main>
               <button onClick={handleSideBar} className="sidebar-toggle">
                    <FaBars />
               </button>
          </main>
     )
}

export default Home
