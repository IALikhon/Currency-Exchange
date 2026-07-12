import { useParams } from "react-router-dom";
import { useData } from "../dataProvidor/DataProvidor";

function RatesDetails() {

    const {id} = useParams();
    const {rates, loading, error} = useData();


    if (loading) {
      return (
        <div className="flex justify-center items-center h-64 bg-slate-950">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
          <p className="ml-3 text-slate-400 font-medium">
            Loading exchange rates...
          </p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="p-4 mb-4 text-sm text-red-400 bg-red-950/40 border border-red-900 rounded-xl max-w-md mx-auto text-center">
          <span className="font-semibold">Error:</span> {error}
        </div>
      );
    }

    if (!rates) return null;
    
    const rate = rates?.find?.((r) => r.quote === id );

    return ( 
    <div>
        {!rate ? ("No rates found") 
        : 
        (
            <div>
                {rate.date}
            </div>
        )}
    </div> 
    );
}

export default RatesDetails;