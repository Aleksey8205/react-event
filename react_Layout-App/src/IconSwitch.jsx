import React from "react";

const IconSwitch = ({ icon, onSwitch}) => {
    return (
        <button onClick={onSwitch}>
      <i className={`material-icons`}>{icon}</i>
    </button>
    )
}

export default IconSwitch;