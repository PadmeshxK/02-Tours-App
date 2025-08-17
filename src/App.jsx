import { useEffect, useState } from 'react'

import Tours from './Components/Tours';
import Loading from './Components/Loading';

const url = "https://www.course-api.com/react-tours-project";

function App() {
  const [data,setData] = useState(null);

  const removeCard = (id) => {
    const newData = data.filter((obj)=>obj.id!=id);
    setData(newData);
  }

 const getData = async () => {
   const resp = await fetch(url);
   const data = await resp.json();
   // console.log(data);
   setData(data);
 };
  useEffect(()=>{
   
    getData();
  },[])

  return (
    <main>

      
      {data?(
        <>
        <h1 className='heading'>{data.length>0?"Our Tours":"No Tours Left"}</h1>
        <span className='line'></span>
        {data.length>0?(
          <Tours removeCard={removeCard} data={data}/>
          ):<button className='not-interested refresh' onClick={getData}>Refresh</button>}
        </>
        ):<Loading />}

    </main>
  )
}

export default App
