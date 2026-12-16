import { useRef } from "react"

function App() {
  const inputRef = useRef<HTMLInputElement>(null);
  
  function handlePrint() {
    console.log("input value: ", inputRef.current?.value);
  }

  return (
    <main className="app">
      <h1>React Revision</h1>
      <input type="text" ref={inputRef} />
      <button onClick={handlePrint}>Print</button>
    </main>
  )
}

export default App
