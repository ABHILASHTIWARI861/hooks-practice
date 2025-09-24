import React from "react";
import { useState } from "react";




var d=new Date();    
var clock=d.getHours()+":"+d.getMinutes()+":"+d.getSeconds();
function App() {
setInterval(gettime,1000);
const [time,setTime]=useState(clock);
function gettime(){
d=new Date();    
clock=d.getHours()+":"+d.getMinutes()+":"+d.getSeconds();
setTime(clock)
}
    return(
        <div className="button">
          <h1>{time}</h1>
            <button onClick={(gettime)}
            >Get Time</button>
        </div>
    )
}


export default App;