import { useState } from "react";
import API from "../services/APIInstance";

function ReceivePage() {
    const [shareCode, setShareCode] = useState("");
    
    const sendShareCode = () => {
        API.get(`/posts/sharecode/${shareCode}`)
            .then((response) => {
                console.log("File link retrieved successfully:", response.data);
                return <div>
                    Link to download file: {response.data}
                </div>
        });
    };

    const setCode = (event: React.ChangeEvent<HTMLInputElement>) => {
        setShareCode(event.target.value);
    }
    return (
        <div className="flex-1 p-6 bg-black flex flex-col gap-4">
            <input type="text" onChange={setCode} placeholder="Enter share code" className="border p-2 rounded-lg w-full" />
            <button onClick={sendShareCode}>Confirm</button>
        </div>
    );
}

export default ReceivePage;