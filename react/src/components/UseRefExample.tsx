import { useRef } from "react";

function UseRefExample() {
  const inputRef = useRef<HTMLInputElement>(null);

  function handlePrint() {
    console.log("input value: ", inputRef.current?.value);
  }

  return (
    <section>
      <input type="text" ref={inputRef} />
      <button onClick={handlePrint}>Print</button>
    </section>
  );
}

export default UseRefExample;
