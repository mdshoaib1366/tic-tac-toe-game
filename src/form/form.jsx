import { useState } from "react";

export default function Form(){

    const [username, setUsername] = useState('');

    function submitHandler(e){
        e.preventDefault()
        console.log(username);
        setUsername('');
    }

    return(<>
        <form onSubmit={(event)=> {
            submitHandler(event);
        }}>
            <input 
                type="text"
                value={username}
                placeholder="Enter username"
                onChange={(event) => {
                    setUsername(event.target.value);
                }}
            />
            <button className="form button">submit</button>
        </form>
    </>
    );
}