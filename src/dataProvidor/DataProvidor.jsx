/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const DataProvidor = ({ children }) => {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const api = "https://api.frankfurter.dev/v2/rates";

    const fetchData = async () => {
      try {
        const res = await fetch(api);

        if (!res.ok) {
          throw new Error(`ERROR || Status ${(await res).status}`);
        }

        const data = await res.json();
        setRates(data);
        setError(null);
      } catch (err) {
        console.log(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
  }, []);

  return (
    <DataContext.Provider value={{ rates, loading, error }}>
      {children}
    </DataContext.Provider>
  );
};

export default DataProvidor;
