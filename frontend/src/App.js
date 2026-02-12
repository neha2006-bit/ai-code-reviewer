import { useState } from "react";
import Editor from "@monaco-editor/react";

function App() {
  const [code, setCode] = useState("// Paste code here");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  // Selected language
  const [language, setLanguage] = useState("javascript");

  // Example code for each language
  const templates = {
    javascript: "function hello(){ console.log('Hello'); }",
    python: "def hello():\n    print('Hello')",
    java:
      "class Main {\n  public static void main(String[] args){\n    System.out.println(\"Hello\");\n  }\n}",
    cpp:
      "#include <iostream>\nusing namespace std;\nint main(){\n  cout << \"Hello\";\n  return 0;\n}",
  };

  // When language changes
  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    setCode(templates[lang]);
  };

  // Analyze code
  const analyzeCode = async () => {
    if (!code.trim()) {
      alert("Please enter code!");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("http://localhost:5000/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          language,
        }),
      });

      const data = await res.json();
      setResult(data.review || "No response");
    } catch (err) {
      setResult("❌ Backend not running");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>🚀 AI Code Reviewer</h1>

      {/* Language Selector */}
      <label>
        Select Language:{" "}
        <select value={language} onChange={handleLanguageChange}>
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>
      </label>

      {/* Code Editor */}
      <div style={{ height: "300px", marginTop: 15 }}>
        <Editor
          height="100%"
          language={language === "cpp" ? "cpp" : language}
          theme="vs-dark"
          value={code}
          onChange={(v) => setCode(v || "")}
          options={{ automaticLayout: true }}
        />
      </div>

      {/* Analyze Button */}
      <button
        onClick={analyzeCode}
        style={{
          marginTop: 15,
          padding: "10px 20px",
          fontSize: 16,
          cursor: "pointer",
        }}
      >
        Analyze Code
      </button>

      {/* Result */}
      <h3>📋 Review Result:</h3>

      {loading ? (
        <p>⏳ Analyzing...</p>
      ) : (
        <pre
          style={{
            background: "#f4f4f4",
            padding: 15,
            whiteSpace: "pre-wrap",
          }}
        >
          {result}
        </pre>
      )}
    </div>
  );
}

export default App;
