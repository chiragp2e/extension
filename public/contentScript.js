function sendMessageToDapp(type, data) {
  window.postMessage({ type: type, payload: data }, "*");
}
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "FROM_BACKGROUND") {
    console.log("Received message in content script:", message.data);
    window.postMessage({ type: "FROM_EXTENSION", message: message.data }, "*");
  }
});
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "FROM_BACKGROUND_ASSET_CREATED") {
    console.log("Received message in content script:", message.data);
    window.postMessage(
      {
        type: "FROM_EXTENSION_ASSET",
        message: `New asset created: ${message.data}`,
      },
      "*"
    );
  }
});
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SIMPLE_MESSAGE") {
    console.log("Received message in background script:", message);
  }
});
async function handleEvent(event) {
  if (event.source === window && event.data.type === "OPEN_WALLET") {
    await chrome.runtime.sendMessage({ type: "SEND_TO_POPUP" });
  } else if (event.source === window && event.data.type === "FORM_DATA") {
    const fullData = event.data.data;
    const mspId = event.data.mspId;
    const peerEndpoint = event.data.peerEndpoint;
    const gatewayPeer = event.data.gatewayPeer;
    const chainCodeName = event.data.chainCodeName;
    const channelName = event.data.channelName;
    const serverTlsCert = event.data.serverTlsCert;
    const tlsCert = event.data.tlsCert;
    const serverTlsKey = event.data.serverTlsKey;
    const transactionName = event.data.transactionName;
    const transactionType = event.data.transactionType;


    console.log("full data :", fullData);
    console.log("full data :", mspId);
    // Use Promise.all to open the wallet and send the data simultaneously
    await Promise.all([
      chrome.runtime.sendMessage({
        type: "FORM_SEND_TO_POPUP",
        content: {
          fullData,
          mspId,
          peerEndpoint,
          gatewayPeer,
          chainCodeName,
          channelName,
          serverTlsCert,
          serverTlsKey,
          tlsCert,
          transactionName,
          transactionType,
        },
      }),
      chrome.runtime.sendMessage({ type: "SEND_TO_POPUP" }),
    ]);
  } else {
    console.log("etc");
  }
}
window.addEventListener("message", handleEvent);

// window.addEventListener("message", function(event) {
//   const receivedMessage = event.data;

//   // Check if it's a message from a DApp to the extension
//   if (receivedMessage.source === "Sender Window") {
//     const action = receivedMessage.action;
//     const data = receivedMessage.data;

//     if (action === "OPEN_WALLET") {
//       console.log("Opening wallet for user:", data.userId);
//     } else {
//       // Handle unknown or unhandled actions
//       console.log("Unknown action:", action);
//     }
//   }
// });

// // Request the global object from the background script
// chrome.runtime.sendMessage({ action: 'getGlobalObject' }, function (response) {
//   const globalObject = response.globalObject;

//   // Expose the globalObject to the webpage's window object
//   window.extensionGlobalObject = globalObject;

//   // You can also dispatch a custom event to notify the webpage's frontend
//   const event = new CustomEvent('extensionGlobalObjectReady', { detail: globalObject });
//   window.dispatchEvent(event);
// });



