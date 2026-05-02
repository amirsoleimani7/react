import React from 'react'

function Categories({filteredItems , unique}) {
          

     
     return (
          <div className='btn-contaienr'>
               {
                    unique.map((u, index) => {
                         return (
                              <button onClick={() => filteredItems(u)}>{u}</button>
                         )


                    })
               }
               {/* <button onClick={() => filteredItems('هدفون')}> </button> */}
          </div>
     )
}

export default Categories
