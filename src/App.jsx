import RatesTable from "./component/RatesTable";
import DataProvidor from "./dataProvidor/DataProvidor";

const App = () => {
  return (
    <DataProvidor>
      <RatesTable />
    </DataProvidor>
  );
};

export default App;
