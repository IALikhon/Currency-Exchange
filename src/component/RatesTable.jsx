import { useData } from "../dataProvidor/DataProvidor";
import { currencyToCountry } from "../utils/currencyToCountry";

const RatesTable = () => {
  const { rates, loading, error } = useData();

  if (loading) return <p>Loading rates...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!rates) return null;

  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Country</th>
          <th>Currency</th>
          <th>Rates</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(rates.rates).map(([code, value]) => (
          <tr key={code}>
            <td>{currencyToCountry[code] ?? "-"}</td>
            <td>{code}</td>
            <td>{value} </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default RatesTable;
