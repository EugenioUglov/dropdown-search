$(document).ready(function () {
  // chrome.storage.sync.set({ "status": {"working": false} }, function(){
  //     // console.log("A data saved callback omg so fancy");
  // });

  // chrome.storage.sync.get(["newUser"], function(storageData){
  //     var newUserData = storageData.newUser;

  //     if (newUserData != undefined) {
  //         $('#name').text(newUserData.name);
  //         $('#lastname').text(newUserData.lastname);
  //         $('#email').text(newUserData.email);
  //         $('#membershipTutorNumber').text(newUserData.membershipTutorNumber);
  //     }
  // });

  // setInterval(setStatus, 1000);

  // function setStatus() {
  //     chrome.storage.sync.get(["status"], function(storageData){
  //         var status = storageData.status;
  //         $('#statusworking').text(status.working);
  //     });
  // }

  enableButtonListeners();
});

function enableButtonListeners() {
  $("button").on("click", function () {
    window.close();
  });

  addSerchFieldsForDropdownsButton.onclick = function() {
    sendMessageToContentScript({"task" : "addSerchFieldsForDropdowns"});
  }

  // setdataofuserbutton.onclick = function() {
  //     var name = prompt ("Inserisci il nome dell'utente", "");
  //     if (name === null) {
  //         return;
  //     }
  //     var lastname = prompt ("Inserisci il cognome dell'utente", "");
  //     if (lastname === null) {
  //         return;
  //     }
  //     var email = prompt ("Inserisci e-mail", "");
  //     if (email === null) {
  //         return;
  //     }
  //     var membershipTutorNumber = prompt ("Inserisci il numero del tutor di appartenenza", "");
  //     if (membershipTutorNumber === null) {
  //         return;
  //     }

  //     chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  //         chrome.tabs.sendMessage(
  //             tabs[0].id,
  //             {
  //                 task: "SetUserData",
  //                 name: name,
  //                 lastname: lastname,
  //                 email: email,
  //                 membershipTutorNumber: membershipTutorNumber,
  //                 tabId: tabs[0].id
  //             },
  //             function(response) {

  //             }
  //         );
  //     })
  // };

  // createuserbutton.onclick = function() {
  //     chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  //         chrome.tabs.sendMessage(
  //             tabs[0].id,
  //             {
  //                 task: "CreateUser",
  //                 tabId: tabs[0].id
  //             },
  //             function(response) {

  //             }
  //         );

  //     })
  // };

  // twothousandforpagebutton.onclick = function() {
  //     chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  //         chrome.tabs.sendMessage(
  //             tabs[0].id,
  //             {
  //                 task: "ShowTwoThousandForPage",
  //                 tabId: tabs[0].id
  //             },
  //             function(response) {

  //             }
  //         );

  //     })
  // };

  // hideflashexercisesbutton.onclick = function() {
  //     chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  //         chrome.tabs.sendMessage(
  //             tabs[0].id,
  //             {
  //                 task: "HideFlashExercises",
  //                 tabId: tabs[0].id
  //             },
  //             function(response) {

  //             }
  //         );

  //     })
  // };

  // createcategorybutton.onclick = function() {
  //     chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  //         chrome.tabs.sendMessage(
  //             tabs[0].id,
  //             {
  //                 task: "CreateCategory",
  //                 tabId: tabs[0].id
  //             },
  //             function(response) {

  //             }
  //         );
  //     })
  // };

  // createcoursebutton.onclick = function() {
  //     chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  //         chrome.tabs.sendMessage(
  //             tabs[0].id,
  //             {
  //                 task: "CreateCourse",
  //                 tabId: tabs[0].id
  //             },
  //             function(response) {

  //             }
  //         );
  //     })
  // };

  // addexercisestolistbutton.onclick = function() {
  //     var exerciseNamesString = prompt ("Scrivi gli esercizi nel modo: AReazSemp 8, AContaSimb 25e, MFinestre a3-c4r8\n\nLa pagina con gli esercizi del deposito Delle Domande deve essere aperta!\n\nIl programma funzionerà in modo più corretto se il nome dell'esercizio rimarrà come in Excel(Esempio: MFinestre), ma i caratteri del livello verranno cambiati in minuscolo(Esempio: a3-c4r8 invece di A3-C4R8).", "");

  //     $('#exercisesforpackage').val(exerciseNamesString);

  //     chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  //         chrome.tabs.sendMessage(
  //             tabs[0].id,
  //             {
  //                 task: "AddExercisesToList",
  //                 exerciseNamesString: exerciseNamesString,
  //                 tabId: tabs[0].id
  //             },
  //             function(response) {

  //             }
  //         );
  //     })
  // };

  // removeexercisesfromlistbutton.onclick = function() {
  //     chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  //         chrome.tabs.sendMessage(
  //             tabs[0].id,
  //             {
  //                 task: "RemoveExercisesFromList",
  //                 tabId: tabs[0].id
  //             },
  //             function(response) {

  //             }
  //         );
  //     })
  // };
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
