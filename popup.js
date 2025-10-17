// This script runs only when the popup is opened.
if(document.querySelector(".popup")){
    const button = document.querySelector(".button")
    const circle = document.querySelector(".circle")

    // State is simple and local to the popup session
    let buttonOn = false;

    button.addEventListener("click", () => {
        
        // 1. Use chrome.tabs.query with a callback to safely get the specific tab ID
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            
            // Check if a valid tab was found (tabs[0] is the current tab)
            if (tabs && tabs.length > 0 && tabs[0].id !== chrome.tabs.TAB_ID_NONE) {
                const targetTabId = tabs[0].id;
                
                // 2. Perform the UI and scripting logic inside the callback
                if(!buttonOn){
                    buttonOn = true;
                    circle.style.animation = "moveCircleRight 1s forwards";
                    button.style.animation = "transformToYellow 1s forwards";
                    
                    // Execute the Dark Mode script using the valid tab ID
                    chrome.scripting.executeScript({
                        target: { tabId: targetTabId },
                        files: ["appOn.js"]
                    });
                } else{
                    buttonOn = false;
                    circle.style.animation = "moveCircleLeft 1s forwards";
                    button.style.animation = "transformToBlue 1s forwards";
                    
                    // Execute the Light Mode script using the valid tab ID
                    chrome.scripting.executeScript({
                        target: { tabId: targetTabId },
                        files: ["appOff.js"]
                    });
                }
            } else {
                // Optional: Handle the case where script injection is not possible (e.g., on a restricted page)
                console.error("Could not find a valid tab ID for script injection.");
            }
        }); // End of chrome.tabs.query
    }); // End of button.addEventListener
}