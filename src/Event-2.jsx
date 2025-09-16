export default function Events(){
    //! Example 1:
    function handleClick(){
        alert(`I'm Clicked`)
    }

       const handleClick3 = () => {
        alert('Clicked Button 2')
    }

    //! Example 2:

    const handleAdd = (num) => {
        const newNum = num + 5;
        alert(newNum)
    }

 
    return(
        <>
        {/* Example 1 */}

        <button onClick={handleClick}>Click Me</button>
        <button onClick={handleClick3} >Click Button 2</button>

        {/* Example 2 */}

        <button onClick={()=> handleAdd(5) }>Click Add Num</button>

        </>
    )
}