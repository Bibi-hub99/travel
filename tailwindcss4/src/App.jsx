//import {useEffect,useState} from "react"
import {RouterProvider} from "react-router-dom"
import routerPages from "./routes/route-pages"
import Context from "./context/context"
import { ToastContainer } from "react-toastify"


function App() {

  /*behave like a source file for the whole application and applies context to the components rendered under the routes it 
  provides*/


  /*useEffect(() => {

  })*/

  return (
    <Context>
      <RouterProvider router={routerPages}/>
      <ToastContainer/>
    </Context>
  )
}

export default App
