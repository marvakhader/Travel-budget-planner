/* ==========================================
   WANDERWISE TRAVEL BUDGET PLANNER
========================================== */


/* ================= MONEY FORMAT ================= */

function money(number) {

    return Number(number).toLocaleString("en-IN");

}


/* ================= GET VALUE ================= */

function getNumber(id) {

    return Number(
        document.getElementById(id).value
    ) || 0;

}


/* ================= GET EXPENSES ================= */

function getExpenses() {

    return {

        hotel: getNumber("hotel"),

        food: getNumber("food"),

        transport: getNumber("transport"),

        shopping: getNumber("shopping"),

        other: getNumber("other")

    };

}


/* ================= TOTAL EXPENSE ================= */

function getTotalExpense() {

    const expenses = getExpenses();

    return (
        expenses.hotel +
        expenses.food +
        expenses.transport +
        expenses.shopping +
        expenses.other
    );

}


/* ================= CALCULATE BUTTON ================= */

function calculateBudget() {

    const destination =
        document
        .getElementById("destination")
        .value
        .trim();

    const days =
        getNumber("days");

    const budget =
        getNumber("budget");

    const error =
        document.getElementById("errorMessage");


    /* VALIDATION */

    if (destination === "") {

        error.innerText =
            "Please enter your destination.";

        return;

    }


    if (days <= 0) {

        error.innerText =
            "Please enter the number of travel days.";

        return;

    }


    if (budget <= 0) {

        error.innerText =
            "Please enter a valid budget.";

        return;

    }


    error.innerText = "";


    updateBudget();


    document
        .getElementById("dashboard")
        .scrollIntoView({
            behavior: "smooth"
        });


    document
        .getElementById("resultMessage")
        .innerHTML =
        "🎉 Budget calculated successfully for <b>"
        + destination +
        "</b>! Enjoy your trip ✈️";

}


/* ================= UPDATE BUDGET ================= */

function updateBudget() {

    const budget =
        getNumber("budget");

    const days =
        getNumber("days");

    const expenses =
        getExpenses();

    const spent =
        getTotalExpense();

    const remaining =
        budget - spent;


    let percentage = 0;

    if (budget > 0) {

        percentage =
            (spent / budget) * 100;

    }


    const safePercentage =
        Math.min(
            Math.max(percentage, 0),
            100
        );


    /* ================= MAIN RESULTS ================= */

    document.getElementById(
        "totalBudget"
    ).innerText =
        money(budget);


    document.getElementById(
        "totalSpent"
    ).innerText =
        money(spent);


    document.getElementById(
        "remaining"
    ).innerText =
        money(Math.max(remaining, 0));


    /* ================= DAILY BUDGET ================= */

    let daily = 0;

    if (days > 0) {

        daily =
            budget / days;

    }

    document.getElementById(
        "dailyBudget"
    ).innerText =
        money(Math.round(daily));


    /* ================= QUICK CARD ================= */

    document.getElementById(
        "quickBudget"
    ).innerText =
        money(budget);


    document.getElementById(
        "quickSpent"
    ).innerText =
        "₹" + money(spent);


    document.getElementById(
        "quickRemaining"
    ).innerText =
        "₹" +
        money(
            Math.max(
                remaining,
                0
            )
        );


    document.getElementById(
        "quickPercent"
    ).innerText =
        Math.round(percentage) + "%";


    /* ================= PROGRESS ================= */

    document.getElementById(
        "percentage"
    ).innerText =
        Math.round(percentage);


    document.getElementById(
        "progress"
    ).style.width =
        safePercentage + "%";


    /* ================= BREAKDOWN ================= */

    document.getElementById(
        "hotelResult"
    ).innerText =
        "₹" + money(expenses.hotel);


    document.getElementById(
        "foodResult"
    ).innerText =
        "₹" + money(expenses.food);


    document.getElementById(
        "transportResult"
    ).innerText =
        "₹" + money(expenses.transport);


    document.getElementById(
        "shoppingResult"
    ).innerText =
        "₹" + money(expenses.shopping);


    document.getElementById(
        "otherResult"
    ).innerText =
        "₹" + money(expenses.other);


    /* ================= MESSAGE ================= */

    const message =
        document.getElementById(
            "budgetMessage"
        );

    const advice =
        document.getElementById(
            "advice"
        );


    if (budget === 0) {

        message.innerText =
            "Enter your trip details to begin.";

        advice.innerText =
            "Keep your expenses below your planned budget for a stress-free trip.";

        return;

    }


    if (spent > budget) {

        message.innerText =
            "⚠️ You have exceeded your budget.";

        advice.innerText =
            "Try reducing shopping, food or accommodation expenses.";

    }

    else if (percentage >= 80) {

        message.innerText =
            "⚡ You are close to your budget limit.";

        advice.innerText =
            "You have used most of your budget. Be careful with additional expenses.";

    }

    else if (percentage >= 50) {

        message.innerText =
            "👍 Your spending is under control.";

        advice.innerText =
            "You are doing well. Keep monitoring your expenses.";

    }

    else {

        message.innerText =
            "✨ Excellent! You have plenty of budget left.";

        advice.innerText =
            "You have enough budget remaining. Enjoy your journey!";

    }

}


/* ================= SAVE TRIP ================= */

function saveTrip() {

    const destination =
        document
        .getElementById("destination")
        .value
        .trim();

    const days =
        getNumber("days");

    const budget =
        getNumber("budget");


    if (
        destination === "" ||
        days <= 0 ||
        budget <= 0
    ) {

        alert(
            "Please calculate your budget before saving the trip."
        );

        return;

    }


    const trip = {

        id: Date.now(),

        destination: destination,

        days: days,

        budget: budget,

        spent: getTotalExpense(),

        remaining:
            budget - getTotalExpense(),

        date:
            new Date()
            .toLocaleDateString("en-IN")

    };


    let trips =
        JSON.parse(
            localStorage.getItem(
                "wanderwiseTrips"
            )
        ) || [];


    trips.unshift(trip);


    localStorage.setItem(
        "wanderwiseTrips",
        JSON.stringify(trips)
    );


    displayTrips();


    alert(
        "Trip saved successfully! ✈️"
    );

}


/* ================= DISPLAY SAVED TRIPS ================= */

function displayTrips() {

    const container =
        document.getElementById(
            "tripHistory"
        );


    const trips =
        JSON.parse(
            localStorage.getItem(
                "wanderwiseTrips"
            )
        ) || [];


    if (trips.length === 0) {

        container.innerHTML = `

            <div class="empty-history">

                <span>🧳</span>

                <h3>
                    No saved trips
                </h3>

                <p>
                    Your saved journeys will appear here.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    trips.forEach(
        trip => {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "saved-trip";


            div.innerHTML = `

                <div>

                    <h3>
                        📍 ${trip.destination}
                    </h3>

                    <small>
                        ${trip.days} days
                        • Saved ${trip.date}
                    </small>

                </div>


                <div>

                    <small>Budget</small>

                    <strong>
                        ₹${money(trip.budget)}
                    </strong>

                </div>


                <div>

                    <small>Spent</small>

                    <strong>
                        ₹${money(trip.spent)}
                    </strong>

                </div>


                <div>

                    <small>Remaining</small>

                    <strong>
                        ₹${money(
                            Math.max(
                                trip.remaining,
                                0
                            )
                        )}
                    </strong>

                </div>


                <button
                    class="delete-btn"
                    onclick="deleteTrip(${trip.id})">

                    ✕

                </button>

            `;


            container.appendChild(div);

        }
    );

}


/* ================= DELETE ================= */

function deleteTrip(id) {

    let trips =
        JSON.parse(
            localStorage.getItem(
                "wanderwiseTrips"
            )
        ) || [];


    trips =
        trips.filter(
            trip => trip.id !== id
        );


    localStorage.setItem(
        "wanderwiseTrips",
        JSON.stringify(trips)
    );


    displayTrips();

}


/* ================= DARK MODE ================= */

function toggleDarkMode() {

    document
        .body
        .classList
        .toggle("dark");


    const button =
        document.getElementById(
            "themeBtn"
        );


    if (
        document
        .body
        .classList
        .contains("dark")
    ) {

        button.innerText = "☀️";

        localStorage.setItem(
            "wanderwiseTheme",
            "dark"
        );

    }

    else {

        button.innerText = "🌙";

        localStorage.setItem(
            "wanderwiseTheme",
            "light"
        );

    }

}


/* ================= LOAD ================= */

window.addEventListener(
    "DOMContentLoaded",
    () => {

        displayTrips();


        const theme =
            localStorage.getItem(
                "wanderwiseTheme"
            );


        if (theme === "dark") {

            document
                .body
                .classList
                .add("dark");

            document
                .getElementById(
                    "themeBtn"
                )
                .innerText = "☀️";

        }

    }
);