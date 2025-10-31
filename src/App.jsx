import { useState } from 'react'
import Accordian from './Accordian'
import "./App2.css"
function App() {
  const [, setCount] = useState(0)

  return (
    <>
      <div id='main-container'>
        <h1>Accrodian Component</h1>
      </div>
      <Accordian/>
      <Accordian/>
      <Accordian/>
    </>
  )
}

export default App
