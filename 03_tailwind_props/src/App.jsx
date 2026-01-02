import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {


  return (
    <>
      <h1 className="text-5xl font-bold underline bg-green-500 from-stone-900 p-4 rounded-2xl mb-4 ">
    Hello world!
      </h1>
      <Card title="Let's Learn Something new" />
      <Card title="Thanks to Hitesh Sir"/>
      
    </>
  )
}

export default App
