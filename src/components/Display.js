import React from "react";
export default function Display({value}){
    return (
        <div className="display" role="textbox" aria-label="calculator-display">
            {value}

        </div>

    );

}