import Card from "./Card.jsx";
import profilePic from "./assets/avatar.jpg";
import secondPic from "./assets/coppy.jpg";
  

function App() {
  return (
    <div className="container">
      <Card person="Chijioke Gideon" pic={profilePic} />
      <Card person="Nwokporo chijioke" pic={secondPic} />
    </div>
  )
}

export default App
