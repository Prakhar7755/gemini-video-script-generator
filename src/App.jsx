import { useState } from "react";
import { ai } from "./lib/gemini.js";
import Markdown from "react-markdown";

import Navbar from "./components/Navbar";

const App = () => {
  const [prompt, setPrompt] = useState("");
  const [res, setRes] = useState("");
  const [loading, setLoading] = useState(false);

  const generateResponse = async () => {
    let promptInput = document.getElementById("prompt");

    if (prompt.trim() === "") {
      alert("Please enter a prompt");
      setPrompt("");
      promptInput.focus();
      return;
    }

    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Give a Video Script for this prompt : " + prompt,
      });
      setRes(response.text);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
    setPrompt("");
  };

  const downloadFile = (extension) => {
    const element = document.createElement("a");
    const file = new Blob([res], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "script." + extension;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Navbar />

      <div className="container mx-auto px-4 py-12 flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            AI Video Script Generator
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Create engaging video scripts in seconds with the power of AI. Just
            describe your topic and let the magic happen.
          </p>
        </div>

        <div className="w-full max-w-3xl flex flex-col items-center">
          <div className="w-full relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              name="prompt"
              id="prompt"
              className="relative w-full bg-gray-800 text-gray-100 border border-gray-700 rounded-xl p-6 text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder-gray-500 transition-all duration-300 min-h-50 resize-y shadow-xl"
              placeholder="Describe your video topic (e.g., 'Top 10 travel destinations in Japan' or 'How to bake a chocolate cake')"
            ></textarea>
          </div>

          <button
            onClick={generateResponse}
            disabled={loading}
            className="mt-8 px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? "Generating..." : "Generate Script"}
          </button>
        </div>

        {res && (
          <div className="w-full max-w-3xl mt-12 animate-fade-in-up">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 shadow-2xl">
              <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
                <h3 className="text-xl font-semibold text-gray-200">
                  Generated Script
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => downloadFile("txt")}
                    className="flex items-center gap-2 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg text-sm transition-colors"
                    title="Download as .txt"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
                      />
                    </svg>
                    .txt
                  </button>
                  <button
                    onClick={() => downloadFile("md")}
                    className="flex items-center gap-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm transition-colors"
                    title="Download as .md"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                      />
                    </svg>
                    .md
                  </button>
                </div>
              </div>
              <div className="prose prose-invert max-w-none">
                <Markdown>{res}</Markdown>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
