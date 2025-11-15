import { useState } from "react";
function Input({ inputText, setInputText, iparap, setIpararap }) {

    const [ open, setOpen] = useState(false);

    function handleChange(event) {
        setInputText(event.target.value);
    }
    function showMessage() {
        setIpararap(`I am ${inputText}`);
    }

    function showText(){
        if (open == true) {
            setOpen(false)
        } else {
            setOpen(true)
        };
    };

    return (
        <div className="input">
        <input className="input-box" type="text" placeholder="Enter your name here" onChange={handleChange} value={inputText} />
        <button className="input-button" onClick={() => { setInputText(""); setIpararap(""); }}>Reset</button>
        {inputText !== "" && ( <button className="input-button" onClick={showMessage}>display</button>)}
        <input className="input-box" type={open ? "text" : "password"} placeholder="Enter a password here" />
        <button className="input-button" onClick={showText}>{open ? "Hide" : "Show"}</button>
        </div>
    );
}
export default Input;