import { useState } from "react"

export default function Batman(){
    const [runs,setRuns] = useState(0)
    const handleSingle = () => {
        let newSingle = runs + 1;
        setRuns(newSingle)
    }

    const handleFours = () => {
        let newFours = runs + 4;
        setRuns(newFours)
    }

    const handleSix = () => {
        let newSix = runs + 6;
        setRuns(newSix)
    }
    return(
        <div>
            <h2>Players: Bangladeshi Batsman</h2>
            <h3>Score : {runs} </h3>
            <button onClick={handleSingle}>Single: </button>
            <button onClick={handleFours}>Four: </button>
            <button onClick={handleSix}>Six: </button>
        </div>
    )
}