import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  // Function to update count and add to history
  const updateCount = (value) => {
    const newCount = count + value;
    setCount(newCount);
    setHistory([...history, newCount]);
  };

  // Reset count and history
  const reset = () => {
    setCount(0);
    setHistory([]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-4">Counter: {count}</h1>

      <div className="flex space-x-4 mb-6">
        <button
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          onClick={() => updateCount(1)}
        >
          Increment
        </button>

        <button
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          onClick={() => updateCount(-1)}
        >
          Decrement
        </button>

        <button
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          onClick={reset}
        >
          Reset
        </button>
      </div>

      <div className="w-full max-w-sm bg-white shadow rounded p-4">
        <h2 className="text-xl font-semibold mb-2">History:</h2>
        {history.length === 0 && <p>No history yet.</p>}
        <ul className="list-disc pl-5">
          {history.map((h, index) => (
            <li key={index}>{h}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}