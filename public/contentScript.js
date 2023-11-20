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
  async function handleEvent(event) {
    if (event.source === window && event.data.type === "OPEN_WALLET"){
      await chrome.runtime.sendMessage({type: "SEND_TO_POPUP"})
    } else if(event.source === window && event.data.type === "FORM_DATA") {  
    const invokerid = event.data.data.invokerid;
    const assetDigest = event.data.data.assetDigest;
    console.log("invokerId:", invokerid);
    console.log("assetDigest:", assetDigest);
   // Use Promise.all to open the wallet and send the data simultaneously
    // await Promise.all([
    //   await chrome.runtime.sendMessage({
    //     type: "FORM_SEND_TO_POPUP",
        // content: {
        //     id: invokerid,
        //     assetDigest: assetDigest
        // }
    // }),
    // await chrome.runtime.sendMessage({ type: "SEND_TO_POPUP"})  ,       
    // ]); 
    await chrome.runtime.sendMessage({ type: "SEND_TO_POPUP",content: {
      id: invokerid,
      assetDigest: assetDigest
  }}) 
    }else{
        console.log("etc")
    }
  }  
window.addEventListener("message", handleEvent);