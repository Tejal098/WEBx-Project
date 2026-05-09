// Check Login

const isLoggedIn = localStorage.getItem("isLoggedIn");

if (!isLoggedIn) {

    window.location.href = "login.html";
}

// Get User Data

const user = JSON.parse(localStorage.getItem("currentUser"));

// Welcome Text

document.getElementById("welcomeText").innerText =
    `Welcome, ${user.name}`;

// Applications Count

document.getElementById("applicationsCount").innerText =
    user.applications.length;


// Placement Readiness

let readiness = 40;

readiness += user.skills.length * 10;

if (
    user.projects &&
    user.projects.trim() !== ""
) {

    readiness += 20;
}

if (
    user.resume &&
    user.resume.trim() !== ""
) {

    readiness += 20;
}

if (readiness > 100) {

    readiness = 100;
}

document.getElementById(
    "placementReadiness"
).innerText = `${readiness}%`;

// Resume Score Logic

let score = 50;

score += user.skills.length * 10;

if (score > 100) {
    score = 100;
}

document.getElementById("resumeScore").innerText =
    `${score}%`;

// Display Skills

const skillsContainer =
    document.getElementById("skillsContainer");

(user.skills || []).forEach(skill => {

    const skillTag = document.createElement("span");

    skillTag.classList.add("skill-tag");

    skillTag.innerText = skill.trim();

    skillsContainer.appendChild(skillTag);

});

// Logout

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "login.html";
});

// Opportunity Recommendations

const opportunitiesContainer =
    document.getElementById(
        "opportunitiesContainer"
    );

// Opportunity Data

const opportunities = [

    {
        type: "Job",
        title: "Frontend Developer Internship"
    },

    {
        type: "Internship",
        title: "Web Development Intern"
    },

    {
        type: "Certification",
        title: "JavaScript Certification Program"
    },

    {
        type: "Hackathon",
        title: "National Coding Challenge 2026"
    }

];

// Show Opportunities Only If Not Placed

if (user.placementStatus !== "Placed") {

    opportunities.forEach(opportunity => {

        const card =
            document.createElement("div");

        card.classList.add(
            "opportunity-card"
        );

        card.innerHTML = `

            <h3>${opportunity.title}</h3>

            <p>${opportunity.type}</p>
        `;

        opportunitiesContainer
            .appendChild(card);

    });

} else {

    // Congratulation Message

    opportunitiesContainer.innerHTML = `

        <div class="placed-card">

            <h2>
                Congratulations 🎉
            </h2>

            <p>
                You are successfully onboarded.
                Opportunity recommendations
                are now stopped.
            </p>

        </div>
    `;
}

// Resume Analyzer

const resumeAnalyzerScore =
    document.getElementById(
        "resumeAnalyzerScore"
    );

const suggestionsList =
    document.getElementById(
        "suggestionsList"
    );

// Score Variables

let resumeScore = 0;

let suggestions = [];

// Skills Analysis

const skillsCount =
    user.skills.length;

resumeScore += skillsCount * 10;

if (skillsCount < 3) {

    suggestions.push(
        "Add more technical skills"
    );
}

// Projects Analysis

if (
    user.projects &&
    user.projects.trim() !== ""
) {

    resumeScore += 25;

} else {

    suggestions.push(
        "Add project experience"
    );
}

// Resume Summary Analysis

if (
    user.resume &&
    user.resume.trim() !== ""
) {

    resumeScore += 25;

} else {

    suggestions.push(
        "Add resume summary"
    );
}

// Technologies Analysis

const technologies = [

    "html",
    "css",
    "javascript",
    "python",
    "java",
    "sql"
];

const matchedTechnologies =
    user.skills.filter(skill =>
        technologies.includes(
            skill.trim().toLowerCase()
        )
    );

resumeScore +=
    matchedTechnologies.length * 5;

// Limit Score to 100

if (resumeScore > 100) {

    resumeScore = 100;
}

// Display Score

resumeAnalyzerScore.innerText =
    `${resumeScore}%`;

// Default Suggestion

if (suggestions.length === 0) {

    suggestions.push(
        "Your resume looks strong"
    );
}

// Display Suggestions

suggestions.forEach(suggestion => {

    const li =
        document.createElement("li");

    li.innerText = suggestion;

    suggestionsList.appendChild(li);

});


// Application Statistics

let appliedCount = 0;

let shortlistedCount = 0;

let rejectedCount = 0;

let selectedCount = 0;

// Count Statuses

user.applications.forEach(application => {

    if (application.status === "Applied") {

        appliedCount++;

    } else if (
        application.status === "Shortlisted"
    ) {

        shortlistedCount++;

    } else if (
        application.status === "Rejected"
    ) {

        rejectedCount++;

    } else if (
        application.status === "Selected" ||
        application.status === "Onboarded"
    ) {

        selectedCount++;
    }

});

// Create Chart

const ctx =
    document.getElementById(
        "applicationsChart"
    );

new Chart(ctx, {

    type: "bar",

    data: {

        labels: [
            "Applied",
            "Shortlisted",
            "Rejected",
            "Selected"
        ],

        datasets: [{

            label: "Applications",

            data: [
                appliedCount,
                shortlistedCount,
                rejectedCount,
                selectedCount
            ],

            backgroundColor: [
                "#2563eb",
                "#f59e0b",
                "#dc2626",
                "#16a34a"
            ],

            borderRadius: 8
        }]
    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                display: false
            }
        },

        scales: {

            y: {

                beginAtZero: true
            }
        }
    }
});


// Dynamic Notifications

const notificationList =
    document.getElementById(
        "notificationList"
    );

notificationList.innerHTML = "";

// Notifications Array

const notifications = [

    "New Frontend Developer job available",

    "Complete more projects to improve resume score",

    "Practice aptitude for better placement readiness"
];

// Add Placement Notification

if (user.placementStatus === "Placed") {

    notifications.unshift(
        "Congratulations! You are placed successfully"
    );
}

// Display Notifications

notifications.forEach(notification => {

    const li =
        document.createElement("li");

    li.innerText = notification;

    notificationList.appendChild(li);

});


function animateCounter(id, target) {

    let count = 0;

    const element =
        document.getElementById(id);

    const interval =
        setInterval(() => {

            count++;

            element.innerText = count;

            if (count >= target) {

                clearInterval(interval);
            }

        }, 30);
}

// Animate Applications

animateCounter(
    "applicationsCount",
    user.applications.length
);