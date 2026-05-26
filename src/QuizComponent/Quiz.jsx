import React,{useContext, useEffect, useState} from 'react';
import "../style/quiz.css";
import { MyContext } from '../Context';
import { Link } from 'react-router-dom';
import Result from './Result';


 const Quiz = () => {

    let [timer,settimer]=useState(50);
    useEffect(()=>{
        if(timer==0){
            return;
        }
        let interval=setInterval(()=>{
            settimer(timer-1);
    
        },1000);
        return()=>{
            clearInterval(interval);
        };
    },{timer})

    let[data,setData,index,setIndex] = useContext(MyContext);
    console.log(data);
    console.log(setData);
    console.log(index);
    console.log(setIndex);
let oneQuest=data[index];
let handleinput=(e)=>{
    console.log(oneQuest);
    oneQuest.yourAnswer=e.target.value;
     setData([...data]);
    

    console.log(oneQuest);
    console.log(data);
    
    
    
    

}
    
    
    
  return (
    <div className="quiz">
        <header>
            <div>   
                <h3>UserName</h3>
            </div>
            <div>
                <h4>Time</h4>
            </div>
        </header>
        <main>
            <div className="question">{oneQuest.question }</div>
            <div>
                {oneQuest.option.map((e,i)=>{
                    return(<div key={i}>
                        <input type="radio" name='opt' value={e} onChange={handleinput} checked={oneQuest.yourAnswer == e ? true :false}/><label htmlFor="">{e}</label>
                    </div>
                       
                    )
                }

               
               )}
            
    
            </div>
            <div>
                {data.map((e,i)=>{
                    return  <button key={e.id} onClick={()=>{
                            setIndex(i)
                        }}>{e.id}</button>
                })}
            </div>
           
        </main>
        <footer>
            <div>
                <button
                onClick={()=>{
                if (index>0){
                    setIndex(index-1);
                        }}}>Previouse question</button>
                <button onClick={()=>{
                    if(index < data.length-1){
                        setIndex(index+1);
                    }
                }}>next question</button>
            </div>
            <div>
                <Link to="/result">
                <button onClick={()=>{
                    let confirmation=confirm("Are really want to submit");
                    console.log(confirmation);

                    if(confirmation){
                        Navigate("./result");
                    }
                }}>submit</button>
                </Link>
            </div>
        </footer>

    </div>
  );
};
export default Quiz;
