import React, { useState } from "react";

import Header from "./component/Header";
import Nav from "./component/Nav";
import Categories from "./component/Categories";
import ItemsList from "./component/ItemsList";
import Footer from "./component/Footer";
import { items } from "./data";

function App() {
  const [itemsData, setItemsData] = useState(items);

  const filterByCategory = (cat) => {
    if (cat === "الكل") {
      setItemsData(items);
    } else {
      const newArr = items.filter((item) => {
        return item.category === cat;
      });
      setItemsData(newArr);
    }
  };

  const filterBySearch = (title) => {
    if (title !== "") {
      const newArr = items.filter((item) => {
        return item.title === title;
      });
      setItemsData(newArr);
    }
  };

  return (
    <div className="">
      <Nav filterBySearch={filterBySearch} />
      <Header />
      <Categories filterByCategory={filterByCategory} />
      <ItemsList itemsData={itemsData} />
      <Footer />
    </div>
  );
}

export default App;
