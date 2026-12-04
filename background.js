function shareCurrentPage() {
    navigator.share({
        title: document.title,
        url: location.href
    });
}

chrome.action.onClicked.addListener((tab) => {
    const isRestrictedPage =
        tab.url.startsWith("chrome://") ||
        tab.url.startsWith("https://chromewebstore.google.com/")

    if (isRestrictedPage) {
        console.log("This page cannot be shared.");
        return;
    }

    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: shareCurrentPage
    })
})