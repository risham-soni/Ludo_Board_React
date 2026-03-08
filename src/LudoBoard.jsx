import { useState } from "react";

export default function LudoBoard() {
    //we create object of use State
    // let [blueMove, setBlueMove] = useState(0);
    // let [yellowMove, setYellowMove] = useState(0);
    // let [greenMove, setGreenMove] = useState(0);
    // let [redMove, setRedMove] = useState(0);

    let [moves, setMoves] = useState({ blue: 0, yellow: 0, green: 0, red: 0 });
    //let [count, setCount] = useState(0);
    

    let updateBlue = () => {
        //moves.blue += 1;
        console.log(`moves = ${moves.blue}`);
        //setMoves({ ...moves, blue: moves.blue + 1 }); //isko hum spread karte hai
        setMoves ((prevMoves) => {
           return { ...prevMoves, blue: prevMoves.blue + 1}
        });
    };

    let updateYellow = () => {
        setMoves ((prevMoves) => {
           return { ...prevMoves, yellow: prevMoves.yellow + 1}
        });
    };

    let updateGreen = () => {
        setMoves ((prevMoves) => {
           return { ...prevMoves, green: prevMoves.green + 1}
        });
    };

    let updateRed = () => {
        setMoves ((prevMoves) => {
           return { ...prevMoves, red: prevMoves.red + 1}
        });
    };

    return (
        <div>
            <p>Game Begins!</p>
            <div className="board">
                <p>Blue Moves = { moves.blue }</p>
                <button style={{backgroundColor: "blue"}} onClick={ updateBlue }>+1</button>
                <p>Yellow Moves = { moves.yellow }</p>
                <button style={{backgroundColor: "Yellow" , color: "black"}} onClick={ updateYellow}>+1</button>
                <p>Green Moves = { moves.green }</p>
                <button style={{backgroundColor: "green"}} onClick={ updateGreen}>+1</button>
                <p>Red Moves = { moves.red }</p>
                <button style={{backgroundColor: "red"}} onClick={ updateRed}>+1</button>

            </div>
        </div>
    )
}