import React , {useEffect, useState} from "react";
import { FaTrash, FaTrashAlt } from 'react-icons/fa';
import "./showBooks.css"
import {useGlobalContext} from "../context/context"


function ShowBooks() {

  const handle = useGlobalContext();

  const handleDelete = (e) => {
    
  }

  useEffect(()=> {
    handle.books.map((book,index) => {
        console.log(`book number : ${index}`);
        console.log(`book name : ${book.bookName}`);
        console.log(`book author : ${book.bookAuthor}`);  
    })
    
  },[handle.books])

  return (
    <>
      <div className={`container ${handle.pageIndex == "home" ? "" : "close"}`}>
        <div className="info">
                      
            <div className="title">
              <h2 className="title-header">لیست کتاب‌ها</h2>
              <p className="descriptipn">شماره و اسم کتاب و نام نویسنده ...</p>
            </div>

            <div className="active-records">
              <div className="indicator"></div>
              <p className="number">تعداد کتاب ها ۶ تا است</p>
            </div>
        </div>
      <table className="ShowBooks">
        {" "}
        <thead className="header">
          <tr>
            <th>شماره</th>
            <th>نام</th>
            <th>نویسنده</th>
            <th>حذف</th>
          </tr>
        </thead>
        <tbody>
          {
            handle.books.map((book,index) => {
                const book_name = book.bookName;
                const book_auhtor = book.bookAuthor;
                const book_number = book.bookNumber;
                
                return (
                <tr>
                  <td>{book_number}</td>
                  <td>{book_name}</td>
                  <td>{book_auhtor}</td>
                  <td> <button className="delete" onClick={handleDelete}><FaTrashAlt/> </button>  </td>
                </tr>
                )
            })
          }
          <tr>
            <td>Row 1, Col 1</td>
            <td>Row 1, Col 2</td>
            <td>Row 1, Col 3</td>
            <td><FaTrashAlt/></td>

          </tr>
          <tr>
            <td>Row 2, Col 1</td>
            <td>Row 2, Col 2</td>
            <td>Row 2, Col 3</td>
            <td>Row 2, Col 4</td>
          </tr>
        </tbody>
      </table>
      </div>
    </>
  );
}

export default ShowBooks;
