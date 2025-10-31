import React, { useState } from 'react'
import './App.css'

const Accordian = () => {
    const[isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div id='field'>
            <button onClick={() => {setIsOpen(!isOpen), setIndex(index + 1)}}><p id='initial'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut, quo! </p> 
            {isOpen ? (<span>-</span>) : (<span>+</span>)}
            </button>
            {isOpen ? (
                <div id='openSegment'>
                    <p id='openPara'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem et eligendi esse deserunt in saepe atque tenetur numquam aliquam, eum dignissimos, magni cum sapiente quibusdam voluptatum ipsum ipsa non. Beatae?
                    </p>
                </div>
            ) : null}
      </div>
    </>
  )
}

export default Accordian
