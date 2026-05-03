import React from "react";

import Expenses from "./components/Expenses/Expenses";
 


const App = () =>{

    let expenses = [
    {
        id:'e1',
        title:'School fee',
        amount: 200,
        date: new Date(2026,4,25)

    },
    {
        id:'e2',
        title:'House Rent',
        amount: 2000,
        date: new Date(2026,4,25)

    },
    {
        id:'e3',
        title:'Food expense',
        amount: 1000,
        date: new Date(2026,4,25)

    },
    {
        id:'e4',
        title:'car insurence',
        amount: 5000,
        date: new Date(2026,4,25)

    }
]
    return (
        <div>
             <h2>Let's get started</h2>
             <Expenses item = {expenses}></Expenses>
        </div>
    )
           
}

export default App;