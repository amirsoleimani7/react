import React,{useContext} from 'react'
import {FaBars} from 'react-icons/fa';
import { AppContext } from './context';

function Home() {
     
     
     return (
          <main>
               <button className="sidebar-toggle">
                    <FaBars />
               </button>
          </main>
     )
}

export default Home
