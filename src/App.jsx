
import './App.css'
import Bottles from './components/Bottles/Bottles'
import { Suspense } from 'react'
function App() {
const bottlesPromise=fetch("/bottles.json").then(res=>res.json())
  return (
    <>
    <h1>Buy Awesome Water Bottles</h1>
    <Suspense fallback={<h3>Loading ... ... ...</h3>}>
      <Bottles bottlesPromise={bottlesPromise}></Bottles>
    </Suspense>
    </>
  )
}

export default App
