import { useState } from "react";
import Input from "./input.jsx";
import Button from "./button.jsx";

function Card({ person, pic, mee }) {

  const [inputText, setInputText] = useState("");
  const [ipararap, setIpararap] = useState("");
  const [button, setButton] = useState(true);
  
  return (
    <div className={button ? "card" : "other-card"}>
        <img className="card-image" src={pic} alt="Gideon" />
        <h2 person="Cijioke Gideon" className={mee ? "card-title" : "caard-title"}>{person}</h2>
        <p className={mee ? "card-text" : "caard-text"}>I am a student, I sleep a lot.</p>
        <p>{ipararap}</p>
        <Input inputText={inputText} setInputText={setInputText} iparap={ipararap} setIpararap={setIpararap} />
        <Button button={button} setButton={setButton}/>
        
    </div>
  );
}

export default Card;
