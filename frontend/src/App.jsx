import { useState } from 'react';
import React from 'react';

export default function App() {
  const [file, setFile] = useState(null);

  async function submitHandler(e) {
    e.preventDefault();
    if (!file) return alert("file not found");

    let formData = new FormData();
    formData.append("myImage", file);

    try {

      let res = await fetch("http://localhost:3000/upload", {
        method: "POST",
        body: formData
      });

      let data = await res.json(); 
      alert(data.message);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed");
    }
  }

  return (
    <div>
      <form onSubmit={submitHandler}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}
