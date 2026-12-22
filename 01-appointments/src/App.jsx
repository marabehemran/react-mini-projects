import { useState } from "react";

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import { person } from "./assets/data";
function App() {
  const [personData, setPersonData] = useState(person);

  const deleteData = () => {
    setPersonData([]);
  };
  const viewData = () => {
    setPersonData(person);
  };
  return (
    <div className="container mx-auto px-6 lg:px-10 xl:px-20">
      <Header person={personData} />
      <Main person={personData} />
      <Footer deleteData={deleteData} viewData={viewData} />
    </div>
  );
}

export default App;
