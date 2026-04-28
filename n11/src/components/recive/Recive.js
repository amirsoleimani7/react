import React from "react";

function Recive({books}) {
    return (
        <>
        {
            books.map((book,index) => {
                console.log(`books is : ${book.bookName} `);
            })
        }
        </>
    )
}

export default Recive;
