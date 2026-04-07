import React from 'react'
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from 'react-icons/fa';

function Reviews({name , job , image, text}) {
     return (
          <div className="reviews">
               <div className='profile-image'>
                    <FaQuoteRight size={24} className='react-quate'/>
                    <img src="https://boom-zrbn.mohtava.cloud/thumbs/api/v1/image/f39e9d38-8848-3a62-b5d3-b3093b081196?zb_svc=fajr-im-prod&zb_dmn=ipm&zb_type=internal&zb_pl=0&zb_referer=zarebin.ir" alt="user's prfile image" />
               </div>
               <h3 className='name'>شهین شایانی</h3>
               <h4 className='job'>برنامه نویس</h4>
               <p className='text'>
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
               </p>
               <div className='buttons'>
                    
                    <div className="wrapper">
                         <button className='random-select'>
                              رندوم
                         </button>
                         <div className='left-right'>
                              <button className="right">
                                   <FaChevronRight/>
                              </button>
                              <button className="left">
                                   <FaChevronLeft/>
                              </button>
                         </div>
                         
                    </div>
               </div>
          </div>
     )
}


export default Reviews
