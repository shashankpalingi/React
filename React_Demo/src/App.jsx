import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Component1 from './components/com1'
import Component2 from './components/com2'
import MemberCard from './components/MemberCard'
import { team } from './data/data'
import StatesDemo from './components/StatesDemo'

function App() {

  return(
    <>  
      {/* <h3>hello shashank</h3>
      <Component1/>
      <Component2/> 
      <h1>This is my team</h1>
      {
        team.map((member)=>{
          return( <MemberCard name={member.name} role={member.role}/>
          ) 
        })
      } */}

      <StatesDemo/>


    </>
  )
}
export default App