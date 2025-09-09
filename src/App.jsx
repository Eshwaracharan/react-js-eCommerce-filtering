import React, { useEffect, useState } from 'react'
import Nav from './navigation/Nav'
import Projucts from './products/Projucts'
import Recomend from './Recomend/Recomend'
import Color from './sisebar/Color/Color'
import Catagry from './sisebar/Catagry/Catagry'
import Sidebar from './sisebar/Sidebar'
import products from './db/data'

function App() {
  const [cst,setcst]=useState("");
  const[col,setCol]=useState("");
  const [cat,setCat]=useState("");
  const [query,setQuery]=useState("");
  //products to display
  const [filtereditems,setFilter]=useState(products);
  useEffect(()=>{
     setFilter(products.filter((val)=>val.title.toLocaleLowerCase().includes(query.toLocaleLowerCase())));
  },[query])

  const handleinputchange=(event)=>{
    setQuery(event.target.value);
  }
  
  const handleranom=(rm)=>{
    setFilter(products.filter((val)=>val.company.toLocaleLowerCase().includes(rm.toLocaleLowerCase())));
  }
  // radio filters cat
  useEffect(()=>{
    console.log("cat"+cat);
    if(cat!=="All"){
    setFilter(products.filter((val)=>val.category.toLocaleLowerCase().includes(cat.toLocaleLowerCase())))}
    else{
      console.log("all");
      setFilter(products);
    }
  },[cat])
  const chang=(event)=>{
    setCat(event.target.value);
  }
  // for color
  useEffect(()=>{
    if(col=="All"){
      setFilter(products);
    }
    else{
    setFilter(products.filter((val)=>val.color.toLocaleLowerCase().includes(col.toLocaleLowerCase())));}
  },[col])
  const chngcol=(event)=>{
    setCol(event.target.value);
  }
  //cost var
  useEffect(()=>{
  setFilter(products.filter((val)=>{
  if(cst==="" || cst==="All"){
    return true;
  }
  let pz=parseInt(val.newPrice);
  let x=parseInt(cst.substring(1,cst.indexOf("-")));
  return pz>=x && pz<=(x+50);
  }));
    },[cst])
const cstchg=(event)=>{
    setcst(event.target.value);
  }
  return (
    <div>
      <Sidebar fun={chang} fun1={chngcol} fun2={cstchg}/>
      <Nav val={query} fun={handleinputchange}/>
      <Recomend fun={handleranom}/>
      <Projucts data={filtereditems}/>
    </div>
  )
}

export default App