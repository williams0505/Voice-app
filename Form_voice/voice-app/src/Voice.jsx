import { useState } from "react";
function Voice() {
  const [name, setName] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("please Enter your name");
    }
    const seatNumber = Math.floor(Math.random() * 100 + 1);

    alert(`Hello ${name}, your seat number is ${seatNumber}`);

    // Speak the message
    window.speechSynthesis.cancel(); // cancel any on going speech
    if (!window.speechSynthesis) {
      alert("speech Synthesis not supported in this browser.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(`Hello ${name}, your seat number is ${seatNumber}`);
    window.speechSynthesis.speak(utterance);
  }
  return(
  
    <div className="Voice">
      <h1>seat allocation Form.</h1>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="Name">name-</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          placeholder="Enter your name "
          value={name}
          onChange={(e)=> setName(e.target.value)}
        />
        <button type="Submit">seat number</button>
      </form>
    </div>
  ) 
}

export default Voice;
