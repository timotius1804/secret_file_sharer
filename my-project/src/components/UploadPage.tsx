import { useState } from "react";
import API from "../services/APIInstance";


export default function UploadPage() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const uploadFile = async () => {
        if (!selectedFile) {
            alert("Please choose a file first.");
            return;
        }
        const formData = new FormData();
        formData.append("file", selectedFile);
        
        await API.post("/posts/test", formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        })
            .then(response => {
                console.log("File uploaded successfully:", response.data);
                return (<div>
                    Sharecode: {response.data.sharecode}
                </div>);
            });
        alert("File uploaded successfully!");
    };

    const changeFile = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setSelectedFile(file);
    };
    const fileData = () => {
        console.log(selectedFile);
		if (selectedFile) {
			return (
				<div>
					<h2>File Details:</h2>
					<p>File Name: {selectedFile.name}</p>
					<p>File Type: {selectedFile.type}</p>
					<p>
						Last Modified: {new Date(selectedFile.lastModified).toDateString()}
					</p>
				</div>
			);
		} else {
			return (
				<div>
					<br />
					<h4>Choose before Pressing the Upload button</h4>
				</div>
			);
		}
	};

    return (
        <div className="flex-1 p-6 bg-black">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">Upload File Page</h2>
            <p>This is where users can upload files.</p>
            <input type="file" className="mt-4 mb-4" onChange={changeFile} />
            <button onClick={uploadFile}>Upload File</button>
            {fileData()}
        </div>
    );
}