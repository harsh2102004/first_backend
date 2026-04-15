import { useState,useEffect } from 'react'
import axios from 'axios';
import './App.css'

function App() {
  const [jokes, setjokes] = useState([])
 useEffect(() => {
    axios.get('/api/jokes')
      .then((response) => {
        setjokes(response.data)
      })
      .catch((error) => {
        console.log('Error fetching jokes:', error)
      })
  }) // Empty array [] ka matlab hai: "Sirf pehli baar render par chalo"

  return(
    <>
     <h1>full stack</h1>
     <p>jokes:{jokes.length}</p>

     {

    jokes.map((joke)=>(
<div key={joke.id}>
  <h3>{joke.title}</h3>
  <p>{joke.content}</p>

</div>

    ))
     }
    </>
  )
}

export default App
