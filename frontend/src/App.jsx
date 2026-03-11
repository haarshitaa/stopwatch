import { useState, useEffect } from "react";
import './App.css';
import StopOutlinedIcon from '@mui/icons-material/StopOutlined';
import LabelImportantOutlinedIcon from '@mui/icons-material/LabelImportantOutlined';
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined';
import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined';
import { useRef } from "react";
function App() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const startTimer = ()=>{
    if(intervalRef.current) return;

    intervalRef.current = setInterval(()=>{
      setTime((prev)=>prev+1);
    },1000);
  };

  const stopTimer = ()=>{
    clearInterval(intervalRef.current);
    intervalRef.current=null;
  }

  const resetTimer = ()=>{
    clearInterval(intervalRef.current);
    intervalRef.current=null;
    setTime(0);
  }

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setTime((prev) => prev + 1);
  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, []);

  const hour = Math.floor(time / 3600);
  const min = Math.floor((time % 3600) / 60);
  const sec = time % 60;

  return (
    <>
    <div style={{backgroundColor:"black",height:"100vh",width:"100vw",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
      <div style={{fontSize:"100px",color:"white"}}>{hour} : {min} : {sec}</div>
      <div style={{display:"flex",gap:"90px"}}>
        <button onClick={stopTimer} style={{background:"none",border:"none",color:"white",cursor:"pointer",fontSize:"100px"}}><StopOutlinedIcon></StopOutlinedIcon></button>
        <button onClick={startTimer} style={{background:"none",border:"none",color:"white",cursor:"pointer",fontSize:"100px"}}><PlayArrowOutlinedIcon></PlayArrowOutlinedIcon></button>
        <button style={{background:"none",border:"none",color:"white",cursor:"pointer",fontSize:"100px"}}
        onClick={() => {
  fetch("http://localhost:3000/createtime", {
    method: "POST",
    body: JSON.stringify({
      date: Date.now(),
      time: time
    }),
    headers: {
      "Content-Type": "application/json"
    }
  })
    .then(res => res.json())
    .then(data => {
      console.log(data);
    })
    .catch(err => {
      console.log(err);
    });
}}
        ><LabelImportantOutlinedIcon></LabelImportantOutlinedIcon></button>
        <button onClick={resetTimer} style={{background:"none",border:"none",color:"white",cursor:"pointer",fontSize:"80px"}}><RestartAltOutlinedIcon></RestartAltOutlinedIcon></button>
      </div>
    </div>
    
    </>
  );
}

export default App;