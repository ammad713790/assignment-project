import { useState } from "react";
import "./Dummy.css"

function Dummy() {
  const [data, setData] = useState([]);

  function getData() {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(r => r.json())
      .then(d => setData(d.slice(0, 3)));
  }

  return (
    <div className="fake ">
      <button onClick={getData}>Get Data</button>

      {data.map(item => (
        <p key={item.id}>{item.title}</p>
      ))}
    </div>
  );
}

export default Dummy;
