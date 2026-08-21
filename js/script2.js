// =============================================
// HTML2 - NAME VERIFICATION
// =============================================


// Get HTML elements
const nameInput = document.getElementById("nameInput");
const message = document.getElementById("message");
const enterButton = document.getElementById("enterButton");


// =============================================
// ENTER BUTTON
// =============================================

enterButton.addEventListener("click", checkName);


// =============================================
// NAME VERIFICATION FUNCTION
// =============================================

function checkName() {

    // Get the name entered by the user
    const name = nameInput.value.trim();


    // -----------------------------------------
    // FIRST NAME
    // -----------------------------------------

    if (name === "Mary") {

        message.innerHTML = "You sure, Mary lang?";

        return;
    }


    // -----------------------------------------
    // INCOMPLETE NAME
    // -----------------------------------------

    if (name === "Mary Nicole") {

        message.innerHTML = "oppss guess again, COMPLETE NAME!";

        return;
    }


    // -----------------------------------------
    // CORRECT FULL NAME
    // -----------------------------------------

    if (name === "Mary Nicole G. Fuerte") {

        /*
         * Tell page3.html that the user
         * successfully passed HTML2.
         *
         * This will be used to attempt
         * automatic music playback.
         */

        sessionStorage.setItem("playMV2", "true");


        /*
         * Go to HTML3
         */

        window.location.href = "page3.html";

        return;
    }


    // -----------------------------------------
    // WRONG NAME
    // -----------------------------------------

    message.innerHTML = "ahai,HAHAHAHAHAHA";

}