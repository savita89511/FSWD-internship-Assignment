import React, { useState } from "react";
import axios from "axios";

function App() {
  const [folderName, setFolderName] = useState("");
  const [folders, setFolders] = useState([]);

  const createFolder = async () => {
    await axios.post("http://localhost:5000/create-folder", {
      folderName,
    });
    alert("Folder Created");
  };

  const getFolders = async () => {
    const res = await axios.get("http://localhost:5000/get-folders");
    setFolders(res.data);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Folder Architect</h2>

      <input
        type="text"
        placeholder="Enter Folder Name"
        onChange={(e) => setFolderName(e.target.value)}
      />

      <br /><br />

      <button onClick={createFolder}>Create Folder</button>
      <button onClick={getFolders}>Show Folders</button>

      <ul>
        {folders.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
