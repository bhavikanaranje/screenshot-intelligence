import { useEffect, useState } from "react";
import { createWorker } from "tesseract.js";

function App() {
  const [screenshots, setScreenshots] = useState(() => {
    return JSON.parse(localStorage.getItem("screenshots") || "[]");
  });

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("screenshots", JSON.stringify(screenshots));
  }, [screenshots]);
  useEffect(() => {
  fetch("https://screenshot-intelligence.onrender.com/health")
    .then((response) => response.json())
    .then((data) => console.log("Backend connected:", data))
    .catch((error) => console.error("Backend connection failed:", error));
  }, []);
  const uploadFiles = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setLoading(true);

    try {
      const worker = await createWorker("eng");

      for (const file of files) {
        const result = await worker.recognize(file);

        const category = /python|java|code|program/i.test(result.data.text)
          ? "Programming"
          : /meeting|schedule|date/i.test(result.data.text)
          ? "Notes"
          : "Other";

        const item = {
          id: Date.now() + Math.random(),
          name: file.name,
          image: await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
          }),
          text: result.data.text,
          category,
        };

        setScreenshots((previous) => [...previous, item]);
      }

      await worker.terminate();
    } catch (error) {
      alert("Unable to process screenshot.");
      console.error(error);
    }

    setLoading(false);
    e.target.value = "";
  };

  const deleteScreenshot = (id) => {
    setScreenshots((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

 const filtered = screenshots.filter((item) => {
  const matchesSearch = (item.text + item.name + item.category)
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    categoryFilter === "All" || item.category === categoryFilter;

  return matchesSearch && matchesCategory;
});

  return (
    <div style={{ padding: "30px", maxWidth: "1000px", margin: "auto" }}>
      <h1>Screenshot Intelligence</h1>
      <p>Your personal AI-powered screenshot library</p>

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={uploadFiles}
      />

      {loading && <p>Extracting text from screenshots...</p>}

      <div style={{
  display: "flex",
  gap: "15px",
  flexWrap: "wrap",
  margin: "25px 0"
}}>
  <div className="stat-card">
    <h2>{screenshots.length}</h2>
    <p>Total Screenshots</p>
  </div>

  <div className="stat-card">
    <h2>{screenshots.filter(s => s.category === "Programming").length}</h2>
    <p>Programming</p>
  </div>

  <div className="stat-card">
    <h2>{screenshots.filter(s => s.category === "Notes").length}</h2>
    <p>Notes</p>
  </div>

  <div className="stat-card">
    <h2>{screenshots.filter(s => s.category === "Other").length}</h2>
    <p>Other</p>
  </div>
</div>

      <input
        type="text"
        placeholder="Search screenshots by text or filename..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: "12px", margin: "20px 0" }}
      />
      <select
  value={categoryFilter}
  onChange={(e) => setCategoryFilter(e.target.value)}
  style={{ padding: "12px", marginBottom: "20px" }}
>
  <option value="All">All Categories</option>
  <option value="Programming">Programming</option>
  <option value="Notes">Notes</option>
  <option value="Other">Other</option>
</select>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
        {filtered.map((item) => (
          <div key={item.id} style={{ border: "1px solid gray", padding: "15px", borderRadius: "10px" }}>
            <img src={item.image} alt={item.name} style={{ width: "100%", height: "160px", objectFit: "contain" }} />
            <h3>{item.name}</h3>
            <p>Category: {item.category}</p>
            <p>{item.text.slice(0, 150)}...</p>
            <button onClick={() => deleteScreenshot(item.id)}>Delete</button>
            <button
  onClick={() => {
    const blob = new Blob([item.text], {
      type: "text/plain"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = item.name.replace(/\.[^/.]+$/, "") + ".txt";

    link.click();
    URL.revokeObjectURL(url);
  }}
>
  Download Text
</button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p>No screenshots found.</p>}
    </div>
  );
}

export default App;