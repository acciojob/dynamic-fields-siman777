
import React, { use, useState } from "react";
import './../styles/App.css';

const App = () => {
  const [field, setField] = useState([{
    name: "name",
    age: "age"
  }])

  function handleClick() {
    setField(prev => [...prev, {
      name: "name",
      age: "age"
    }])
  }

  const handleDelete=(index)=>{
    setField(prev=>prev.filter((ele,i)=>i!==index));
  }
  return (
    <div>
      <form>

        {

          field.map((ele, index) => (
            <div key={index}>
              <input type="text" name="name" placeholder="name" />
              <input type="number" name="age" placeholder="age" />
              <button type="button" onClick={()=>handleDelete(index)}>Remove</button>
            </div>
          )
          )
        }
        <button type="submit">submit</button>
      </form>
      <button type="button" onClick={handleClick}>Add more</button>
    </div>
  )
}

export default App
