import React from 'react'

const App = () => {

  // Clear in browser local storage
  // localStorage.clear();   < ----- terminal ka local stoarage clear hota hain 
  // sessionStorage.clear(); < ----- seesion jab tak chalu hain tab tak open rahta hain / clear ho jata hain 
  
  // Methods in two  get and set
  // localStorage.setItem('user','Shubham');  < ---- ye store ho jata hain local storage main / website band kiye tab bhi ye dikta hain   
  // const user = localStorage.getItem('user')
  // console.log(user);    ye call kiya tab console par print huye ki user name Shubham 
 
//  pratice 1
  // localStorage.setItem('age','22')
  // const age = localStorage.getItem('age')
  // console.log(age);   < ---- console par print hua age

  // third method removeitem
  // localStorage.removeItem('user')
  // localStorage.removeItem('age') browser madhun donhi user ani age remove zale 

  // practice 2 
  // const user ={
  //   username:'Shubham',
  //   age:70,
  //   city:'Solapur',
  //   flatNo : 101
  // }
  // console.log(user); < ----- direct save hot nahi ye local storage la  

  // localStorage.setItem('user',JSON.stringify(user)) he use kela tr object madheye save zalela data string madheye save hoto
 
  // save kele la data disto 
 const user = JSON.parse(localStorage.getItem('user'))
 console.log(user); // print hoty console la 
 
//  console.log(typeof(user)); // type sangto data cha for ex string in console 
  
  
  return (
    <div>App</div>
  )
}

export default App