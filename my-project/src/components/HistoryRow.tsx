function HistoryRow({index, name, date} : {index: number, name: string, date: string}) {
    return (
        <li className="flex flex-row w-full h-16 p-8 bg-white text-blue-600 items-center divide-indigo-500 bg-black">
            <div className="w-1/10">
                <p>
                    {index}
                </p>
            </div>
            <div className="w-6/10">
                <p>
                    {name}
                </p>
            </div>
            <div className="w-3/10">
                <p>
                    {date}
                </p>
            </div>
        </li>
    );
}

export default HistoryRow;