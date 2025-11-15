import { useState } from "react";

function  Button({ mee, button, setButton }) {
    const [count, setCount] = useState(0);
    

    function changeButton(){
        if (button == true) {
            setButton(false)
        } else {
            setButton(true)
        }
    }

    function handleClick() {
        setCount(count + 1);
    }
    function handleReset() {
        setCount(0);
    }
    return (
        <div className="button">
           <button className={mee ? "card-button" : "caard-button"} onClick={handleClick}>clicked {count} {(count == 1) || (count == 0) ? `time` : `times`}</button>
           <button className={mee ? "card-button" : "caard-button"} onClick={handleReset}>Reset</button>
           <button className={button == true ? "other-card-button" : "other-button"} onClick={changeButton}>Button is {button ? `on` : `off`}</button>
        </div>
    );
};

export default Button;