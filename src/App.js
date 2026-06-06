import { useState } from "react";
import Selection from "./Component/Selection";
function App() {
  
  const[clicked, setClicked]=useState(false)
  function gotoSelection(){

    setClicked(true)

  }

  if(clicked == true)
     return <Selection />
  return (
    <>
    <h3>Welcome to Amazon!</h3>
    <button onClick={gotoSelection}>Select Product</button>
    </>
  );
}

export default App;
