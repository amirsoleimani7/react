import React , {useEffect, useState} from "react";
import { FaTrash, FaTrashAlt } from 'react-icons/fa';
import "./showBooks.css"
import {useGlobalContext} from "../context/context"
import Recive from "../recive/Recive";


function ShowBooks() {

  const handle = useGlobalContext();
  
  const handleDelete = (e) => {      
    for (let i = 0; i < handle.books.length; ++i){
      if (handle.books[i].bookNumber === e.currentTarget.getAttribute('book-no')){
        return handle.delete_book(e.currentTarget.getAttribute('book-no'), false);
      }
    }
    console.log(`no matchs were found :(`);
  }
  
  return (
    <>
      <div className={`container ${handle.pageIndex === "home" ? "" : "close"}`}>
        <div className="info">
                      
            <div className="title">
              <h2 className="title-header">لیست کتاب‌ها</h2>
              <p className="descriptipn">شماره و اسم کتاب و نام نویسنده ...</p>
            </div>

            <div className="active-records">
              <div className="indicator"></div>
              <p className="number">تعداد کتاب ها {JSON.parse(localStorage.getItem('books')).length} تا است</p>
            </div>
        </div>

      <table className="ShowBooks">
       
        <thead className="header">
          <tr>
            <th>شماره</th>
            <th>نام</th>
            <th>نویسنده</th>
            <th>
              حذف
            <button className="delete-all delete" onClick={()=> {handle.delete_book(-1,true)}}>Delete All</button>
            </th>
          </tr>
        </thead>

        
        <tbody>
          {
            JSON.parse(localStorage.getItem('books')).map((book,index) => {
                const book_name = book.bookName;
                const book_auhtor = book.bookAuthor;
                const book_number = book.bookNumber;
                
                return (
                <tr className="item" key={index}>
                  <td>{book_number}</td>
                  <td>{book_name}</td>
                  <td>{book_auhtor}</td>
                  <td><button className="delete" book-no={book_number} onClick={handleDelete}><FaTrashAlt/> </button>  </td>
                </tr>
                )
            })
          }
        </tbody>
      </table>
      
      {
        JSON.parse(localStorage.getItem('books')).length === 0 ?<div className="empty">کتابی در کتابخانه نیست.</div> :  <></>
      }
      
      </div>
      <Recive books={handle.books}/>
    </>
  );
}

export default ShowBooks;
