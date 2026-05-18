import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
Hello, how are you

where do you live?

<div>
  this is a new div
</div>
<div>
  this is another div
</div>
<input type='button' value={"Click Me"}/>
    </>
  )
}

export default App
