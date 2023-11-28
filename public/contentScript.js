function sendMessageToDapp(type, data) {
  window.postMessage({ type: type, payload: data }, "*");
}
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "FROM_BACKGROUND") {
    console.log("Received message in content script:", message.data);
    window.postMessage({ type: "FROM_EXTENSION", message: message.data }, "*")
  }
});
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "FROM_BACKGROUND_ASSET_CREATED") {
    console.log("Received message in content script:", message.data);
    window.postMessage({ type: "FROM_EXTENSION_ASSET", message: `New asset created: ${message.data}`}, "*");
  }
});
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SIMPLE_MESSAGE") {
    console.log("Received message in background script:", message);
  }
});
async function handleEvent(event) {
  if (event.source === window && event.data.type === "OPEN_WALLET"){
    await chrome.runtime.sendMessage({type: "SEND_TO_POPUP"})
  } else if(event.source === window && event.data.type === "FORM_DATA") {  
  const fullData =event.data.data;
  const id =event.data.data.assetDigest
  const assetDigest =event.data.data.assetDigest
  console.log("full data :", fullData);

  // Use Promise.all to open the wallet and send the data simultaneously
  await Promise.all([
    chrome.runtime.sendMessage({
      type: "FORM_SEND_TO_POPUP",
      content: {
          fullData,
          id,
          assetDigest
      }
  }),
      chrome.runtime.sendMessage({ type: "SEND_TO_POPUP" })        
  ]); 
  }else{
      console.log("etc")
  }
}  
window.addEventListener("message", handleEvent);