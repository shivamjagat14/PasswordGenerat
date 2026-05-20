import './App.css';
import {useState} from 'react'
import { LC, NC, SC, UC } from './Data/Data';

function App() {
  let [uppercase,setuppercase]=useState(false);
  let [lowercase,setlowercase]=useState(false);
  let [specialcase,setspecialcase]=useState(false);
  let [numbercase,setnumbercase]=useState(false);
  let [passlength,setpasslength]=useState(null);
  let [finalpass,setfinalpass]=useState(null);
  
  let createpassword =()=>{
    let finalpassword="";
    let charset="";
    if(uppercase||lowercase||specialcase||numbercase){
      if(uppercase) charset+=UC;
      if(lowercase) charset+=LC;
      if(specialcase) charset+=SC;
      if(numbercase) charset+=NC;

      for(let i=1;i<=passlength;i++){
        finalpassword+=charset.charAt(Math.floor(Math.random()*charset.length))
        setfinalpass(finalpassword);
      }
    }
    else{
      alert("plz check at list one case")
    }
    console.log(finalpassword);
  }

  let copypass=()=>{
    navigator.clipboard.writeText(finalpass)
  }
  return (
    <>
      <div className="PasswordBox">
        <h3>Password Generater</h3>
        <div className='inputbox'>
          <input type='text' value={finalpass} readOnly/><button onClick={copypass}>Copy</button>
        </div>
        <div className='passlength'>
          <label>Password length</label>
          <input type='number' min={7} max={20} value={passlength} onChange={(event)=>setpasslength(event.target.value)}/>
        </div>
        <div className='checkboxs'>
          <div className='Capital'>
            <label>UpperCase leter</label>
            <input type='checkbox' checked={uppercase} onClick={()=>setuppercase(!uppercase)}/>
          </div>
          <div className='smaller'>
            <label>Smaller leter</label>
            <input type='checkbox' checked={lowercase} onClick={()=>setlowercase(!lowercase)} />
          </div>
          <div className='number'>
            <label>Number</label>
            <input type='checkbox' checked={numbercase} onClick={()=>setnumbercase(!numbercase)}/>
          </div>
          <div className='Special'>
            <label>Special Character</label>
            <input type='checkbox' checked={specialcase} onClick={()=>setspecialcase(!specialcase)}/>
          </div>
        </div>
        <div className='generatebtn'>
          <button onClick={createpassword}>Generate Button</button>
        </div>
      </div>
    </>
  );
}

export default App;
