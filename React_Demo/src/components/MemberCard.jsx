import React from "react";

function MemberCard({name,role}){
    return(
        <>
            <h3>name:{name}</h3>
            <h3>role: {role}</h3>
        </>
    )
}
export default MemberCard;