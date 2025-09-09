import React, { useState } from "react";
import "./Sorter.css";

const Sorter = () => {
  const [inp, setInp] = useState<string[]>([]);
  const [word, setWord] = useState<string>("");
  const [show, setShow] = useState<string>("");

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWord(e.target.value);
  };

  
  const addWord = () => {
    if (word.trim().length === 0) return;
    setInp((prev) => [...prev, word.trim()]);
    setWord("");
  };

  const sortedInput = () => {
    let arr = [...inp];
    arr.sort();
    setShow(arr.join(", "));
  };

  const unsortInput = () => {
    let arr = [...inp];
    arr.sort().reverse();
    setShow(arr.join(", "));
  };

  return (
    <div className="sorter-container">
      <div className="sorter-box">
        <h1>Word Sorter</h1>

        <div className="input-row">
          <input
            type="text"
            onChange={handleInput}
            value={word}
            placeholder="Enter a word"
          />
          <button onClick={addWord}>Add</button>
        </div>

        <div className="button-row">
          <button onClick={sortedInput} className="asc">
            Sort Asc
          </button>
          <button onClick={unsortInput} className="desc">
            Sort Desc                                          
          </button>
        </div>

        <div className="output">
          <h3>Words Entered:</h3>
          <p>{inp.join(", ") || "—"}</p>

          <h3>Result:</h3>
          <p>{show || "—"}</p>
        </div>
      </div>
    </div>
  );
};

export default Sorter;
