// Admin Protection

const isAdmin =
    localStorage.getItem("isAdmin");

if (isAdmin !== "true") {

    alert("Access Denied");

    window.location.href = "dashboard.html";
}
// Get Existing Jobs

let jobs =
    JSON.parse(localStorage.getItem("jobs")) || [];

// Default Jobs

if (jobs.length === 0) {

    jobs = [

        {
            id: 1,
            title: "Frontend Developer Intern",
            company: "Infosys",
            location: "Pune",
            salary: "4 LPA",
            skills: ["HTML", "CSS", "JavaScript"]
        },

        {
            id: 2,
            title: "Software Engineer",
            company: "TCS",
            location: "Mumbai",
            salary: "6 LPA",
            skills: ["Java", "SQL", "JavaScript"]
        },

        {
            id: 3,
            title: "Backend Developer",
            company: "Wipro",
            location: "Bangalore",
            salary: "5.5 LPA",
            skills: ["NodeJS", "SQL", "JavaScript"]
        },

        {
            id: 4,
            title: "Web Development Intern",
            company: "Accenture",
            location: "Hyderabad",
            salary: "3.5 LPA",
            skills: ["HTML", "CSS", "React"]
        },

        {
            id: 5,
            title: "Python Developer",
            company: "Cognizant",
            location: "Chennai",
            salary: "5 LPA",
            skills: ["Python", "SQL", "Django"]
        }

    ];

    localStorage.setItem(
        "jobs",
        JSON.stringify(jobs)
    );
}

// Elements

const jobForm =
    document.getElementById("jobForm");

const adminJobsContainer =
    document.getElementById(
        "adminJobsContainer"
    );

// Display Jobs

function displayAdminJobs() {

    adminJobsContainer.innerHTML = "";

    jobs.forEach(job => {

        const jobCard =
            document.createElement("div");

        jobCard.classList.add("admin-job-card");

        jobCard.innerHTML = `

            <h3>${job.title}</h3>

            <p>
                <strong>Company:</strong>
                ${job.company}
            </p>

            <p>
                <strong>Location:</strong>
                ${job.location}
            </p>

            <p>
                <strong>Salary:</strong>
                ${job.salary}
            </p>

            <p>
                <strong>Skills:</strong>
                ${job.skills.join(", ")}
            </p>

            <button
                class="delete-btn"
                onclick="deleteJob(${job.id})">

                Delete

            </button>
        `;

        adminJobsContainer.appendChild(jobCard);

    });

}

// Add Job

jobForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const title =
        document.getElementById("jobTitle")
            .value;

    const company =
        document.getElementById("companyName")
            .value;

    const location =
        document.getElementById("jobLocation")
            .value;

    const salary =
        document.getElementById("jobSalary")
            .value;

    const skills =
        document.getElementById("jobSkills")
            .value
            .split(",");

    // New Job

    const newJob = {

        id: Date.now(),

        title,

        company,

        location,

        salary,

        skills
    };

    jobs.push(newJob);

    // Save Jobs

    localStorage.setItem(
        "jobs",
        JSON.stringify(jobs)
    );

    // Refresh UI

    displayAdminJobs();

    // Reset Form

    jobForm.reset();

});

// Delete Job

function deleteJob(id) {

    jobs =
        jobs.filter(job => job.id !== id);

    localStorage.setItem(
        "jobs",
        JSON.stringify(jobs)
    );

    displayAdminJobs();

}

// Initial Display

displayAdminJobs();

// Get User Applications

// Get All Users

let users =
    JSON.parse(localStorage.getItem("users")) || [];

// Applications Container

const applicationsAdminContainer =
    document.getElementById(
        "applicationsAdminContainer"
    );

// Display Applications

function displayApplications() {

    applicationsAdminContainer.innerHTML = "";

    users.forEach(user => {

        (user.applications || []).forEach(application => {

            const applicationCard =
                document.createElement("div");

            applicationCard.classList.add(
                "admin-job-card"
            );

            applicationCard.innerHTML = `

                <h3>${application.jobTitle}</h3>

                <p>
                    <strong>Student:</strong>
                    ${user.name}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${application.status}
                </p>

                <select
                    onchange="
                    updateStatus(
                        '${user.email}',
                        ${application.id},
                        this.value
                    )"
                >

                    <option value="Applied"
                    ${application.status === "Applied"
                    ? "selected" : ""}>
                    Applied
                    </option>

                    <option value="Shortlisted"
                    ${application.status === "Shortlisted"
                    ? "selected" : ""}>
                    Shortlisted
                    </option>

                    <option value="Rejected"
                    ${application.status === "Rejected"
                    ? "selected" : ""}>
                    Rejected
                    </option>

                    <option value="Selected"
                    ${application.status === "Selected"
                    ? "selected" : ""}>
                    Selected
                    </option>

                    <option value="Onboarded"
                    ${application.status === "Onboarded"
                    ? "selected" : ""}>
                    Onboarded
                    </option>

                </select>
            `;

            applicationsAdminContainer
                .appendChild(applicationCard);

        });

    });

}

// Update Status

function updateStatus(
    email,
    applicationId,
    newStatus
) {

    users = users.map(user => {

        if (user.email === email) {

            user.applications =
                user.applications.map(application => {

                    if (
                        application.id === applicationId
                    ) {

                        application.status =
                            newStatus;

                        if (
                            newStatus === "Onboarded"
                        ) {

                            user.placementStatus =
                                "Placed";
                        }
                    }

                    return application;
                });
        }

        return user;
    });

    // Save Users

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    // Update Current User Session

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "currentUser"
            )
        );

    const updatedCurrentUser =
        users.find(user =>
            user.email === currentUser.email
        );

    localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedCurrentUser)
    );

    displayApplications();

    alert("Application Updated");
}

// Initial Display

displayApplications();