import { useState } from 'react'
import BulbOn from "./assets/bulbOn.png"
import BulbOff from "./assets/bulbOff.png"

function App() {
  let [bulb,setBulb]=useState(false)
  let manage=()=>{
    setBulb(!bulb)
    
  }
  return (
    <>
    <img src={bulb?BulbOn:BulbOff} alt="" width={"200px"} />
    {/* <img src={BulbOn} alt="" /> */}
    <button onClick={manage}>{bulb?"On":"Of"}</button>
    </>
  )
}

export default App