import React from "react";
export default function Button({children, onClick, className =''}) {
    return(
        <div>
            <button 
            type="button"
            className={`calc-button ${className}`}
            onClick={onClick}
            >
                {children}
            </button>
        </div>
    );

}