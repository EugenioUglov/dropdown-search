$(document).ready(function () {
  enableButtonListeners();
});

function enableButtonListeners() {
  $("button").on("click", function () {
    window.close();
  });

  addSerchFieldsForDropdownsButton.onclick = function() {
    sendMessageToContentScript({"task" : "addSerchFieldsForDropdowns"});
  }
}

function sendMessageToContentScript(contentObject, onResponse) {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    contentObject.tabId = tabs[0].id;

    chrome.tabs.sendMessage(tabs[0].id, contentObject, function (response) {
      if (onResponse != undefined) {
        onResponse(response);
      }
    });
  });
}