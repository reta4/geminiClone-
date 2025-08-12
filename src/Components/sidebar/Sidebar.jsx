import { act, useEffect, useState } from "react";
import "./sidebar.css";
import { FiAlignJustify } from "react-icons/fi";
import { BsFillPlusCircleFill } from "react-icons/bs";
import { BiSolidMessageRoundedCheck } from "react-icons/bi";
import { FaQuestion } from "react-icons/fa";
import { MdHistory } from "react-icons/md";
import { IoSettings } from "react-icons/io5";
const Sidebar = () => {
  const [showFullSidebar, setShowFullSidebar] = useState(false);
  //getting the last question from local host
  let Activites = [];
  for (let i = 0; i <= localStorage.length; i++) {
    console.log(localStorage.key(i));
    Activites.push(localStorage.key(i));
  }
  const place = Activites.length - 1;
  return (
    <>
      <div className="sidebar">
        <div className="top">
          <FiAlignJustify
            onClick={() => setShowFullSidebar(!showFullSidebar)}
            className="menu"
          />
          <div className="newchat">
            <BsFillPlusCircleFill
              onClick={() => setShowFullSidebar(!showFullSidebar)}
              className="plus"
            />
          </div>
          <div className="recent">
            {Activites?.map((last, index) => {
              if (last && index < 4) {
                return (
                  <div className="recent-entries" key={last}>
                    <BiSolidMessageRoundedCheck className="recent-icon" />
                    <p>
                      {showFullSidebar
                        ? last.substring(0, 22) + "..."
                        : last.substring(0, 10)}
                    </p>
                    ;
                  </div>
                );
              }
            })}
          </div>
        </div>
        <div className="bottom">
          <div className="bottom-item recent-entries">
            <FaQuestion className="icon" />
            {showFullSidebar && <p>Help</p>}
          </div>
          <div className="bottom-item recent-entries">
            <MdHistory className="icon" />
            {showFullSidebar && <p>Activity</p>}
          </div>
          <div className="bottom-item recent-entries">
            <IoSettings className="icon" /> {showFullSidebar && <p>Setting</p>}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
