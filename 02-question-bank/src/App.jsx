import { useState } from "react";

import Header from "./component/Header";
import FormQA from "./component/FormQA";
import QAList from "./component/QAList";

import { qustion } from "./data";

function App() {
  const [data, setData] = useState(qustion);

  const addIem = (newItem) => {
    setData([...data,newItem]);
  };
  const DeleteItems = () => {
    setData([]);
  };

  const deleteOneItem = (items) => {
    setData([...items]);
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-10">
      <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-soft">
        <Header />
        <FormQA onAdd={addIem} />
        <QAList
          data={data}
          DeleteItems={DeleteItems}
          deleteOneItem={deleteOneItem}
        />
      </div>
    </div>
  );
}

export default App;
