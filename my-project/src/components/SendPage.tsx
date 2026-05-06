import { useState } from "react";
import HistoryRow from "./HistoryRow";
import GetData from "../services/api";

function SendPage() {
const [index, setIndex] = useState(0);
  const dataList = GetData();

  function nextPage() {
    setIndex(index + 1);
  }
    return (
        <>
            <ul className="flex-1 flex-col grow p-4 bg-black overflow-y-scroll">
            {dataList.slice(index*50, (index+1)*50).map((data) => (
                <HistoryRow
                key={data.filename}
                index={dataList.indexOf(data) + 1}
                name={data.filename}
                date={data.sharecode.toString()}
                />
            ))}
            </ul>
            <button onClick={nextPage}>Next Page</button>
        </>
    );
}


export default SendPage;