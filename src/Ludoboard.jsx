import { useState } from "react";
export default function Ludoboard(){
    let[moves,setMoves]=useState({Blue:0,Yellow:0,Green:0,Red:0});
    //let[arr,setArr]=useState(["no moves"]);
    let updateBlue=()=>{
        // moves.Blue+=1;
        console.log(`moves.Blue=${moves.Blue}`);
        setMoves((prevMoves)=>{
           return {...prevMoves,Blue:prevMoves.Blue + 1};  
        });  
        
       // setArr([...arr],"blue moves")
    };
    return(
        <div>
        <p>Game Begins</p>
        <div className="board">
            <p>Blue Moves={moves.Blue}</p>
            <button style={{backgroundColor:"blue"}}onClick={updateBlue}> +1</button>
             <p>Yellow Moves={moves.Yellow}</p>
            <button style={{backgroundColor:"Yellow"}}>+1</button>
             <p>Green  Moves={moves.Green}</p>
            <button style={{backgroundColor:"Green"}}>+1</button>
             <p>Red Moves={moves.Red}</p>
            <button style={{backgroundColor:"red"}}>+1</button>
        </div>
        </div>
    )
}