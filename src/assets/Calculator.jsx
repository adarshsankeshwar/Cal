import {useState} from 'react'

export default function Calculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState("");

    function add(){
        setResult(Number(num1)+Number(num2));
    }
    function sub(){
        setResult(Number(num1)-Number(num2));
    }
    function mul(){
        setResult(Number(num1)*Number(num2));
    }
    function div(){
        if(Number(num2) === 0){
            setResult("Can not divide by Zero");
        }else {
            setResult(Number(num1)/ Number(num2));
        }
    }
    function clearAll(){
        setNum1("");
        setNum2("");
        setResult("");
    }
  return (
    <div className='container'>
         <h1>🧮 Simple Calculator</h1>
      <input
        type="number" placeholder="Enter First NUmber" value={num1} onChange={(e)=> setNum1(Number(e.target.value))}
      />
        <input
            type="number" placeholder="Enter Second Number" value={num2} onChange={(e)=> setNum2(Number(e.target.value))}
        />
        <div className="btngp">
            <button onClick={add}>+</button>
            <button onClick={sub}>-</button>
            <button onClick={mul}>*</button>
            <button onClick={div}>/</button>

        </div>
        <h2>Result: {result}</h2>
        <button className="clearBtn" onClick={clearAll}>Clear</button>
    </div>
  )
}
