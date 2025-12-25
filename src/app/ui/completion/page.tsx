"use client";
import { useState } from "react";

const Completion = () => {
  const [prompt, setPrompt] = useState("");
  const [completion, setCompletion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const complete = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setPrompt("");
    try {
      const response = await fetch("/api/completion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      setCompletion(data.text);
    } catch (error) {
      console.log("Error:", error);
      setError(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="completionPage">
      {isLoading ? (
        <div>Loading...</div>
      ) : completion ? (
        <div className="whitespace-pre-wrap m-10 border border-slate-900 h-9/12 w-9/12 p-4 rounded-xs shadow-slate-600">
          {completion}
        </div>
      ) : null}
      <form onSubmit={complete}>
        <section className="searchContainer">
          <input
            type="text"
            placeholder="How can I help you?"
            className="inputClasses"
          />
          <button className="btn">Send</button>
        </section>
      </form>
    </div>
  );
};

export default Completion;
