import React, { useEffect, useState } from 'react'
// import { users } from './users'

const url= "https://api.github.com/users"

function AllUsers() {
     const [userData,setUserdata]=useState(false)

     function handleClick(){
        setUserdata(!userData)
     }
    
// async function getUsers(){
//     const response = await fetch(url);
//     const user=response.json();
//     console.log(user)
//     setUserdata(user)

// }


   
  return (
    <div>
        {userData ? <h2>Data found</h2> : <h2>Data not found</h2>}
        
        <button onClick={handleClick}>ShowUser</button>
    </div>
  )
}

export default AllUsers