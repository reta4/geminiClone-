import { createContext, useState } from "react";
import run from "../confing/gemini.js";

export const Context = createContext({});

const ContextProvider = (props) => {
  //this is the main content that will be display at the big screen(middle page)
  const [input, setInput] = useState(null);

  //thoes will be the past question that user have been asked
  const [recentPrompt, setRecentPrompt] = useState([]);

  //this will be the last/previous question of the user
  const [prevPrompt, setPrevprompt] = useState([]);

  const [showResult, setShowresult] = useState(false);
  const [loading, setLoading] = useState(false);

  //this is the full respones data:
  const [resultData, setResultdata] = useState("");

  const onSend = async (prompt) => {
    setResultdata("");
    setLoading(true);
    setShowresult(true);
    setRecentPrompt(input);
    const res = await run(prompt);
    setResultdata(res);
    setLoading(false);
    setInput("");
  };

  const contextValue = {
    prevPrompt,
    setPrevprompt,
    onSend,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
  };

  //
  return (
    <Context.Provider value={contextValue}>{Context.children}</Context.Provider>
  );
};

export default ContextProvider;
