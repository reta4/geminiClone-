/* eslint-disable react/no-unknown-property */
import { useContext, useEffect, useState } from "react";
import "./main.css";
import { FaRegLightbulb } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { FaCode } from "react-icons/fa";
import { FaRegCompass } from "react-icons/fa";
import { BiSolidImageAdd } from "react-icons/bi";
import { FaMicrophone } from "react-icons/fa";
import { IoSendSharp } from "react-icons/io5";
import run from "../../confing/gemini";
import { image } from "../../assets/image.js";

import { addToLocal } from "../../confing/localhosting.js";
import Loading from "../Loading/Loading.jsx";
const Main = () => {
  const [currentQ, setCurrentQ] = useState("");
  const [Answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleSendQuestion = async (currentQ) => {
    if (currentQ) {
      setLoading(!loading);
    }

    let data = await run(currentQ);
    data = data.split("*");
    addToLocal(currentQ, data);
    if (data) {
      setLoading(false);
      setAnswer(data);
      setShowResult(true);
      setCurrentQ("");
    }
  };

  return (
    <div className="main" style={{ background: "whitesmoke" }}>
      <div className="nav">
        <p style={{ color: "skyblue", fontSize: "1.5rem", fontWeight: 700 }}>
          GeminiClone
        </p>
        <img className="profileImage" src={image} alt="profile image" />
      </div>
      {/* ----------------------- */}
      <div className="mainContainer">
        {loading && <Loading />}
        {showResult && (
          <div
            className="content"
            style={{
              background: "whitesmoke",
              widows: "100%",
              boxShadow: "{}",
            }}
          >
            <p
              style={{
                fontSize: "1.1rem",
                fontWeight: "600",
                lineHeight: "2rem",
                margin: "2rem 2rem",
              }}
            >
              {Answer}
            </p>
          </div>
        )}
        {!showResult && (
          <div className="greet">
            <p>
              <span style={{ color: "rgb(0, 213, 255)" }}>Hello,Dev.</span>
            </p>
            <p>how ca i help you today? </p>

            <div className="cards">
              <div className="card">
                <p>Suggest beautiful places top see on an upcoming trip trip</p>
                <FaRegCompass className="icon" />
              </div>
              <div className="card">
                <p>Brainstorm team banding activities for our work retreat</p>

                <FaMessage className="icon" />
              </div>

              <div className="card">
                <p>improve the readability of the following code</p>

                <FaCode className="icon" />
              </div>
              <div className="card">
                <p>briefly summarize this concept:urban planning</p>
                <FaRegLightbulb className="icon" />
              </div>
            </div>
          </div>
        )}
        {/* search section */}
        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              placeholder="enter a prompt here"
              onChange={(e) => setCurrentQ(e.target.value)}
            />
          </div>
          <div className="icons">
            <IoSendSharp onClick={() => handleSendQuestion(currentQ)} />
            <BiSolidImageAdd />
            <FaMicrophone />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
