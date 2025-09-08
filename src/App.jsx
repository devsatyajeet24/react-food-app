import background from "./assets/background.png"
import logo from "./assets/white-logo.png"

import React from "react"

function App() {
  

  return (
    <>
    <div className=" relative bg-[url('/src/assets/background.png')] bg-cover bg-center min-h-screen ">
     <div className="absolute inset-0 bg-black/50 z-0 "></div>

        {/* this is the navbar*/}
        <div className="relative z-10 flex justify-between items-center py-8 px-8">
           <div className="">
            <img src={logo} alt="" />
           </div>

           <div className=" flex justify-between gap-8 text-xl text-yellow-300 "> 
              <button className="hover:cursor-pointer " >Ourmenu</button>
              <button className="hover:cursor-pointer"  >Maps</button>
              <button className="hover:cursor-pointer" >About</button>
              <button className="hover:cursor-pointer">Contents</button>
           </div>

           <div>
            <button className="bg-red-400 text-xl text-white py-3 px-10 hover:cursor-pointer ">Order</button>
           </div>
     
      </div>
      {/* the hero sections*/}
      <div className="relative z-10` flex flex-col justify-center text-center items-center py-32">
          <h1 className="text-yellow-400 text-9xl font-poppins ">
             <span className="block">A Restaurant That </span> 
            <span className="block"> Only Servers </span>
            <span className="block">Delicious Food</span>
           </h1>
          <div className="py-12">
          <button type="button" className="text-white text-2xl bg-red-400 justify-center px-20 py-6 hover:cursor-pointer"> Read Our Menu</button></div>
      </div>
    </div>
    </>
  )
}

export default App
