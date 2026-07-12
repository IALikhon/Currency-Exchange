import { Route, Routes } from "react-router-dom";
import RatesTable from "./pages/RatesTable";
import DataProvidor from "./dataProvidor/DataProvidor";
import RatesDetails from "./pages/RatesDetails";

const App = () => {
  return (
    <DataProvidor>
      <Routes>
        <Route path="/" element= {<RatesTable/>} />
        <Route path="/:id" element = {<RatesDetails />} />
      </Routes>
    </DataProvidor>
  );
};

export default App;
