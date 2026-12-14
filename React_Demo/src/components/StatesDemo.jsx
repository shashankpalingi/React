import React from "react";
import { useState,useEffect } from "react";
function StatesDemo(){
    const [videoName,setVideoName]=useState("React JS");
    const [likes,setLikes]=useState(45);
    {/* useEffect */}
    useEffect(()=>{
        console.log("likes updated");
    },[likes]);
    return( 
        <>
            <h1>States Demo</h1>
            <h3>Video Name: {videoName}</h3>
            <h3>video likes :{likes}</h3>
            <button onClick={()=>setLikes(likes+1)}>like video</button>
            {/* conditional rendering */}
            {
                likes >= 50 && <p>video is trending</p>
            }
        </>
    )
}
export default StatesDemo;