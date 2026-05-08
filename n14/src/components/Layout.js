import React from "react"
import "./layout.css"

function Layout({children}) {
    console.log(children[0]);
    return (
       <div className="main-section">
            {
                children
            }
        </div>
    )
}


export default Layout;