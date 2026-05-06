import { useState, useEffect } from 'react';
import API from './APIInstance';

interface Data {
    uuid: string;
    filename: string;
    key: string;
    expired_at: number;
    sharecode: number;
}

function GetData() {
    const [data, setData] = useState<Data[]>([]);
    console.log("Fetching data from API");
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await API.get('/posts');
                console.log("Data fetched:", response.data);
                setData(response.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []); 
    console.log(data);
    return data;
}

export default GetData;