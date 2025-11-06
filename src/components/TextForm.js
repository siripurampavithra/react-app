import React, { useState } from 'react'

export default function TextForm(props) {
    const handleOnClick=()=>{
        setText(text.toUpperCase())
        props.showAlert('converted to uppercase',
          'success'
        )
    }
    const handleLoClick=()=>{
        setText(text.toLowerCase())
    }
    const handleOnChange=(event)=>{
        console.log("handleonchange")
        setText(event.target.value)
    }
    const [text,setText]=useState("text area here")
  return (
    <>
    <div className='container' style={{color:props.mode=='dark'?'white':'#0c4177'}}>
    <h1>{props.heading}</h1>
    <div className='mb-3' >
      <textarea id="mybox" className='form-control' rows="8" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode=='dark'?'gray':'white',color:props.mode=='dark'?'white':'black'}}></textarea>
    </div>
    <button className="btn btn-primary" onClick={handleOnClick}>Convert to uppercase</button>
    <button  className="btn btn-primary" onClick={handleLoClick}>Convert to lowercase</button>
    </div>
    <div className='container my-3' style={{color:props.mode=='dark'?'white':'#0c4177'}}>
        <h1>Your text summary</h1>
        <p>{text.trim().length==0?0:text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} minutes read</p>
    </div>
    <div className='container my-3' style={{color:props.mode=='dark'?'white':'#0c4177'}}>
      <h3>preview</h3>
      <p>{text.length>0?text:'enter in text box to preview it here'}</p>
    </div>
    </>
  )
}
