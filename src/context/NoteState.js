/* global chrome */
import React, { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) =>{
    const [state,setState] = useState(null)
    const [mspId,setmspId] = useState(null)
    const [peerEndpoint,setpeerEndpoint] = useState(null)
    const [gatewayPeer,setgatewayPeer] = useState(null)
    const [chainCodeName,setchainCodeName] = useState(null)
    const [channelName,setchannelName] = useState(null)
    const [serverTlsCert,setserverTlsCert] = useState(null)
    const [serverTlsKey,setserverTlsKey] = useState(null)
    const [tlsCert,settlsCert] = useState(null)
    const [transactionName,settransactionName] = useState(null)
    const [transactionType,settransactionType] = useState(null)

    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message.type === "FORM_SEND_TO_POPUP") {
          let fullData = message.content.fullData;
          let mspId = message.content.mspId;
          let peerEndpoint = message.content.peerEndpoint;
          let gatewayPeer = message.content.gatewayPeer;
          let chainCodeName = message.content.chainCodeName;
          let channelName = message.content.channelName;
          let serverTlsCert = message.content.serverTlsCert;
          let serverTlsKey = message.content.serverTlsKey;
          let tlsCert = message.content.tlsCert;
          let transactionName = message.content.transactionName;
          let transactionType = message.content.transactionType;
          setState(fullData)
          setmspId(mspId)
          setpeerEndpoint(peerEndpoint)
          setgatewayPeer(gatewayPeer)
          setchainCodeName(chainCodeName)
          setchannelName(channelName)
          setserverTlsCert(serverTlsCert)
          setserverTlsKey(serverTlsKey)
          settlsCert(tlsCert)
          settransactionName(transactionName)
          settransactionType(transactionType)
          console.log("Content from frontend in 1st page:", fullData);
          console.log(`mspid is ${mspId}`)
          // console.log(`2 ${peerEndpoint}`)
          // console.log(` 3 ${gatewayPeer}`)
          // console.log(`4 ${chainCodeName}`)
          // console.log(`5 ${channelName}`)
          // console.log(`6 ${serverTlsCert}`)
          // console.log(`7 ${serverTlsKey}`)
          // console.log(`8 ${tlsCert}`)
          // console.log(`9 ${transactionName}`)
          // console.log(`10 ${transactionType}`)
        }
      });
    return(
        <NoteContext.Provider value={[mspId,peerEndpoint,gatewayPeer,chainCodeName,channelName,serverTlsCert,serverTlsKey,tlsCert,transactionName,transactionType,state]}>
        {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;




// /* global chrome */
// import React, { useState } from "react";
// import NoteContext from "./noteContext";

// const NoteState = (props) =>{
//     const [state,setState] = useState(null)
//     chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
//         if (message.type === "FORM_SEND_TO_POPUP") {
//           let fullData = message.content.fullData;
//           setState(fullData)
//           console.log("Content from frontend in 1st page:", fullData);
//         }
//       });
//     // const state = {
//     //     "name":"vishal singh"
//     // }
//     return(
//         <NoteContext.Provider value={state}>
//         {props.children}
//         </NoteContext.Provider>
//     )
// }

// export default NoteState;