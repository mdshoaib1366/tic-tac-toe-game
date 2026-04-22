import React from "react";
import Ex2 from "./Ex2";

export default function Ex1(val){

    console.log("1c all "+val.user);

    return (
        <>
            <h2 className="text-1xl font-bold bg-amber-500">Xe1111  {val.user}</h2>
            <Ex2 user="Kajol"/>
        </>
    );
}