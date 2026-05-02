import React, { useState } from 'react';
import Categories from './Categories';
import Menu from './Menu';
import items from './data';

function App() {
  const [menuItems, setMenuItems] = useState(items);
 
  return (
    <main>
      <section className="menu section">
        <div className="title">
          <h2>محصولات ما</h2>
          <div className="underline"></div>
        </div>
        <Categories />
        <Menu items={menuItems} />
      </section>
    </main>
  );
}

export default App;
