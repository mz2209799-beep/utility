import React, { useState } from 'react'
import './Form.css';

function Form(props){
    
    const upClick = () =>{
        let newtext = text.toUpperCase();
        setText (newtext);
    }

    const downClick = () =>{
        let newtext = text.toLowerCase();
        setText (newtext);
    }

    const clearClick = () =>{
        let newtext = "";
        setText (newtext);
    }

    const formationClick = () =>{
        let newtext = text.replace(/\s+/g," ").trim();
        // if (newtext === "");

        newtext = newtext.replace(/(^\w|[.,!]\s+\w)/g, letter => letter.toUpperCase());
        if (!newtext.endsWith(".")){
            newtext = newtext + ".";
        }
        setText (newtext);
    }

    const [ count, setCount ] = useState(0);
    const [ text, setText] = useState("");
    
    const handler = (event) =>{
    setText (event.target.value);
    }
    return(
    
        <>
        <div className='container my-3' style={{color: props.mode==='dark'?'white':'black'}}>
            <h1> Enter The Detail Here</h1>
            <textarea
            className="Text w-full h-40 p-3 border rounded"
            value={text}
            onChange={handler}
            style={{
                backgroundColor: props.mode === 'dark' ? '#24241e17' : 'white',
                color: props.mode === 'dark' ? 'white' : 'black'
            }}
            ></textarea>
    <button disabled={text.length === 0} className='btn btn-outline-primary mx-1 my-1' onClick={upClick}>UpperCase</button>
    <button disabled={text.length === 0} className='btn btn-outline-danger mx-1 my-1' onClick={downClick}>LowerCase</button>
    <button disabled={text.length === 0} className='btn btn-outline-success mx-1 my-1' onClick={formationClick}>Formation</button>
    <button disabled={text.length === 0} className='btn btn-outline-success mx-1 my-1' onClick={clearClick}>Clear</button>
    </div>
    <div className='container'style={{color: props.mode==='dark'?'white':'black'}}>
        <h2>You Click {count} Times</h2>
        <button className='btn btn-outline-success mx-1' onClick={() => setCount(count + 1)}>Increment</button>
        <button className='btn btn-outline-danger mx-1' onClick={() => setCount(count - 1)}>Decremnet</button>
        <button className='btn btn-outline-primary mx-1' onClick={() => setCount(0)}>Reset</button>
    </div>
    <div className='container'style={{color: props.mode==='dark'?'white':'black'}}>
        <h2>Counting of Words & Letters</h2>
        <p>No of Words are {text.split(/\s+/).filter((element)=>{ return element.length!==0}).length} <br />No of characters are {text.length}</p>
        <p>Time For Read {(0.008 * text.split(/\s+/).filter(w => w).length)} Minutes</p>
        <h2>Preview</h2>
        <p>{text}</p>
    </div>
    <div>
    </div>
</>
 );
}


export default Form;