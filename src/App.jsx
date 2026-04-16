import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [data,setData] = useState([]);

  useEffect(()=>{
async function getData(){
const res = await fetch('http://universities.hipolabs.com/search?country=United+States');
const response = await res.json();
setData(response);

};

getData();

  },)

  return (
    <>
     {data.map((item,index)=>{
      return <>
<h2>{item.name}</h2>
<h3>{item.country}</h3>
<p><a>{item.web_pages}</a></p>

<br></br>
<br></br>

      </>
     })}

    </>
  )
}

export default App
