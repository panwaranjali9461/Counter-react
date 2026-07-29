import { useState } from 'react'
import './App.css'
import Button from './components/Buttons'

function App() {
  
   let [count, setCount] =useState(0)
  

    function increament(){
      setCount(count+1)
    }
    function decreament(){
      setCount(count-1)
    }
     function reset(){
      setCount(0)
    }
    
    


  return (
    <>
    
      <h1>Counter App</h1>
      <p>count:{count}</p>
      <br></br>
      <div className='Button'>
      {/* <button onClick={increament}>➕  INCREAMENT</button>
      <button onClick={decreament} >➖  DECREAMENT</button>
      <button onClick={reset}>🔄️  REST</button> */}
      <Button text="INRCEMENT" func={increament} />
      <Button text="DECREMENT" func={decreament} />
      <Button text="RESET" func={reset}/> 
      </div> 
    </>
  )
}

export default App
