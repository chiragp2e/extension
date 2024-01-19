let globalObject = {
  // Define properties or methods for your global object
  message: "Hello from the extension!",
  // You can add more properties or methods here
};

// Listen for requests from content scripts to access the global object
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.action === 'getGlobalObject') {
    sendResponse({ globalObject });
  }
});

// Inject content script on every page load
chrome.tabs.onUpdated.addListener(function (tabId, changeInfo, tab) {
  if (changeInfo.status === 'complete') {
    chrome.tabs.executeScript(tabId, { file: 'contentScript.js' });
  }
});


console.log("background.js 3");
let walletExtensionWindow = null;
  // chrome.runtime.onSuspend.addListener(function() {
  //   localStorage.removeItem('key');
  // });
  
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "SEND_TO_POPUP") {
        chrome.tabs.query({}, (tabs) => {
            tabs.forEach((tab) => {
              chrome.tabs.sendMessage(tab.id, { type: "SIMPLE_MESSAGE",  content: "This is a simple message from the background script!" });
            });
        });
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
                        console.log("Hi from background.js");
                        console.log("New window created:", newWindow);
                        walletExtensionWindow = newWindow;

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




const myMessage = {
    type: "SIMPLE_MESSAGE",
    content: "This is a simple message from the background script!"
};

// Log the created message
console.log("Created message:", myMessage);
