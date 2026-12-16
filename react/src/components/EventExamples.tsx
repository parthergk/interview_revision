import { useState } from "react";

 const EventExamples = () => {
    const [value, setValue] = useState<string>("");
    
    function handleInput(event:React.ChangeEvent<HTMLInputElement>){
        // setValue(event.currentTarget.value)
        console.log(event.currentTarget.value);
        
    }
    
    return (
        <div>
            <h1>Events</h1>
            <input type="text" onChange={handleInput}/>        
        </div>
    )
 }

 export default EventExamples;