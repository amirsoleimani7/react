import React , {useEffect, useState} from "react";
import "./showBooks.css"
import {useGlobalContext} from "../context/context"


function ShowBooks() {

  const handle = useGlobalContext();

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
          <tr>
            <td>Row 1, Col 1</td>
            <td>Row 1, Col 2</td>
            <td>Row 1, Col 3</td>
            <td>Row 1, Col 4</td>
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
