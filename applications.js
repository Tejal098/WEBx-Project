// Check Login

const isLoggedIn =
    localStorage.getItem("isLoggedIn");

if (!isLoggedIn) {

    window.location.href = "login.html";
}

// Get User

const user =
    JSON.parse(localStorage.getItem("currentUser"));

// Applications Container

const applicationsContainer =
    document.getElementById(
        "applicationsContainer"
    );

// No Applications

if (!user.applications ||
    user.applications.length === 0) {

    applicationsContainer.innerHTML = `

        <div class="empty-card">

            <h2>No Applications Yet</h2>

            <p>
                Start applying for jobs to track
                your placement journey.
            </p>

        </div>
    `;

} else {

    // Display Applications

    user.applications.forEach(application => {

        const card =
            document.createElement("div");

        card.classList.add("application-card");

        // Status Class

        let statusClass = "";

        if (application.status === "Applied") {

            statusClass = "status-applied";

        } else if (
            application.status === "Shortlisted"
        ) {

            statusClass = "status-shortlisted";

        } else if (
            application.status === "Rejected"
        ) {

            statusClass = "status-rejected";

        } else if (
            application.status === "Selected"
        ) {

            statusClass = "status-selected";

        } else if (
            application.status === "Onboarded"
        ) {

            statusClass = "status-onboarded";
        }

        // Card UI

        card.innerHTML = `

            <h3>${application.jobTitle}</h3>

            <p>
                <strong>Company:</strong>
                ${application.company}
            </p>

            <p>
                <strong>Location:</strong>
                ${application.location}
            </p>

            <p>
                <strong>Salary:</strong>
                ${application.salary}
            </p>

            <p>
                <strong>Applied Date:</strong>
                ${application.appliedDate}
            </p>

            <p>
                <strong>Match Percentage:</strong>
                ${application.matchPercentage}%
            </p>

            <div class="status-badge ${statusClass}">

                ${application.status}

            </div>
        `;

        applicationsContainer.appendChild(card);

    });

}