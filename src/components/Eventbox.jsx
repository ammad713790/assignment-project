import React from 'react'
import "./Eventbox.css"
const Eventbox = (props) => {
  return (
    <>
    <div className="Card">
       <h3>{props.title}</h3>
       <p>{props.date}</p>
       <p>{props.Location}</p>
       <p>{props.description}</p>
       <button >REGISTOR</button>

    </div>
    
    </>
  )
}

export default Eventbox