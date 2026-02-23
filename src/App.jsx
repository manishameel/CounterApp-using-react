//es project ko bnane k liye vite react ki website pr jao or commnd copy krke yha terminal pr paste krdo

//react k flow ko smjhne k liye  lec-> 2,3,4 dekh lo


import { useState } from 'react'//hook yha se aata hai
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  //yha pe apn hook use esliye kiya hai kyuki ese use nhi krte to UI pr har jgh counter ki value update nhi hoti hai
//react UI ko control krta hai

  let [counter, setCounter] = useState(15)//yha counter ans setcounter ka name apn kuch bhi rkha skte hai

  //let counter = 15

  const addValue = () => {
    //console.log("clicked",counter);
    //counter = counter + 1;
    setCounter(counter+1)//setCounter vo value leta hai jo counter k ander dlni hai yani new value

  }

  //add value ki trh rmove value ka function ya method
  const removeValue = () => {
    //console.log("clicked", counter)
    if(counter !== 0){
      setCounter(counter-1)
    }// else{
    //   setCounter(counter-1)
    // }
  }
  return (
    <>
      <h1>chai aur react</h1>
      <h2>Counter value : {counter}</h2>

      <button onClick={addValue}>Add value {counter}</button>
      <br/>
      <button onClick={removeValue}>remove value  {counter}</button>

      <p>footer : {counter}</p>

    </>
  )
}

export default App
