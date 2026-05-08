import React, { use, useState } from 'react';
import Categories from './Categories';
import Menu from './Menu';
import items from './data';
import { renderToReadableStream } from 'react-dom/server';

function App() {

  const [menuItems, setMenuItems] = useState(items);
  
  const getUnique = (data) => {
    const uniq = [];
    
    data.map((d, index) => {
      if (!uniq.find(x => x.includes(d.category))){
        uniq.push(d.category);
      }
    })
            
    return uniq;
  }
  
  console.log(`unique is: ${getUnique(items)}`);


  const [unique_cats , setUnique] = useState();
  
  
  const filteredItems = (category) => {
    if (category === 'همه'){  
      const new_items = items;
      setMenuItems(new_items);
    }

    else {
      const new_items = items.filter((item) => item.category === category);
      setMenuItems(new_items);  
    }    
     
  }

  
  return (
    <main>
      <section className="menu section">
        <div className="title">
          <h2>محصولات ما</h2>
          <div className="underline"></div>
        </div>
        <Categories filteredItems={filteredItems} unique={getUnique(items)}/>
        <Menu items={menuItems}/>
      </section>
    </main>
  );
}

export default App;
