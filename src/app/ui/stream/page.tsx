"use client";
import { useCompletion } from "@ai-sdk/react";

const Stream = () => {
  const {
    input,
    handleInputChange,
    handleSubmit,
    completion,
    isLoading,
    error,
  } = useCompletion({ api: "/api/stream" });
  return (
    <div className="completionPage">
      {error && <div>{error.message}</div>}
      {isLoading && !completion && <div>Loading...</div>}
      {completion && (
        <div className="whitespace-pre-wrap m-10 border border-slate-900 h-9/12 w-9/12 p-4 rounded-xs shadow-slate-600 overflow-y-scroll scroll-">
          {completion}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <section className="searchContainer">
          <input
            type="text"
            placeholder="How can I help you?"
            className="inputClasses"
            value={input}
            onChange={handleInputChange}
          />
          <button className="btn" disabled={isLoading}>
            Send
          </button>
        </section>
      </form>
    </div>
  );
};

export default Stream;
