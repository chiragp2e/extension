console.log("backgroundjs 3");
let walletExtensionWindow = null;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "SEND_TO_POPUP") {
        if (walletExtensionWindow && !walletExtensionWindow.closed) {
            chrome.windows.update(walletExtensionWindow.id, { focused: true });
        } else {
            chrome.windows.getCurrent({ populate: true }, (currentWindow) => {
                const popupWidth = 370;
                const popupHeight = 500;
                const left = currentWindow.left + currentWindow.width - popupWidth;
                const top = currentWindow.top;
                chrome.windows.create(
                    {
                        url: chrome.runtime.getURL("index.html"),
                        type: "popup",
                        width: popupWidth,
                        height: popupHeight,
                        left: left,
                        top: top,
                    },
                    (newWindow) => {
                        console.log("New window created:", newWindow);
                        walletExtensionWindow = newWindow;
                        let assetId = message.content.id;
                        console.log("asset id is :",assetId)
                        const fromBackground= async()=>{
                            await chrome.runtime.sendMessage({ type: "FROM_BACKGROUND_TO_FRONTEND"})
                        }
                       
                        // Add an event listener to handle window closure
                        chrome.windows.onRemoved.addListener((closedWindowId) => {
                            if (walletExtensionWindow && closedWindowId === walletExtensionWindow.id) {
                                walletExtensionWindow = null;
                            }
                        });
                    }
                );
            });
        }
      }else if (message.type === "POPUP_TO_BACKGROUND") {
        console.log("Received message in background script:", message.data);
        chrome.tabs.query({}, (tabs) => {
            tabs.forEach((tab) => {
              chrome.tabs.sendMessage(tab.id, { type: "FROM_BACKGROUND", data:message.data });
            });
        });
  }else if (message.type === "ASSET_CREATED") {
        console.log("Received asset created message in background script:", message.data);
        chrome.tabs.query({}, (tabs) => {
            tabs.forEach((tab) => {
              chrome.tabs.sendMessage(tab.id, { type: "FROM_BACKGROUND_ASSET_CREATED", data: message.data });
            });
        });
      }
    return true;
});




  