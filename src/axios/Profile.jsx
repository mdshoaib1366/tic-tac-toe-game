import axios from "axios";
import { useState } from "react";

export default function Profile(){

    const [data, setData] = useState([]);
   
    async function getData() {
        const res = await axios.get('https://picsum.photos/v2/list?page=0&size=5')

        setData(res.data);
        console.log(data);
    }

    return (<>
        <button onClick={getData}
            className="bg-teal-300 text-gray-400 font-semibold text-2xl px-7 m-5 rounded-2xl cursor-pointer">
                Get data
            </button>
        <div className="p-5 bg-amber-400" >
            {data.map((elem, idx) => {
                return <div key={idx} className="bg-indigo-300 text-pink-600 flex items-center justify-between w-full p-3">
                    <img className="h-40" src={elem.download_url}/>
                    <h2>{elem.author}</h2>
                </div>
            })}
        </div>
    </>);
}
