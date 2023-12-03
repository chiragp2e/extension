/* global chrome */
import React, { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) =>{
    const [state,setState] = useState(null)
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message.type === "FORM_SEND_TO_POPUP") {
          let fullData = message.content.fullData;
          setState(fullData)
          console.log("Content from frontend in 1st page:", fullData);
        }
      });
    // const state = {
    //     "name":"vishal singh"
    // }
    return(
        <NoteContext.Provider value={state}>
        {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;