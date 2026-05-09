// Check Login

const isLoggedIn =
    localStorage.getItem("isLoggedIn");

if (!isLoggedIn) {

    window.location.href = "login.html";
}

// Job Data
// Get Jobs From LocalStorage

let jobs =
    JSON.parse(localStorage.getItem("jobs")) || [];

// Get Elements

const jobsContainer =
    document.getElementById("jobsContainer");

const searchInput =
    document.getElementById("searchInput");

const filterSelect =
    document.getElementById("filterSelect");

// Get User

const user =
    JSON.parse(localStorage.getItem("currentUser"));

// Display Jobs

// Display Jobs

function displayJobs(jobList) {

    jobsContainer.innerHTML = "";

    if (jobList.length === 0) {

        jobsContainer.innerHTML = `

        <div class="empty-card">

            <h2>No Jobs Found</h2>

            <p>
                No jobs match your search.
            </p>

        </div>
    `;

        return;
    }

    jobList.forEach(job => {

        // User Skills

        const userSkills =
            user.skills.map(skill =>
                skill.trim().toLowerCase()
            );

        // Job Skills

        const requiredSkills =
            job.skills.map(skill =>
                skill.trim().toLowerCase()
            );

        // Matched Skills

        const matchedSkills =
            requiredSkills.filter(skill =>
                userSkills.includes(skill)
            );

        // Missing Skills

        const missingSkills =
            requiredSkills.filter(skill =>
                !userSkills.includes(skill)
            );

        // Match Percentage Formula

        const matchPercentage =
            Math.round(
                (matchedSkills.length /
                    requiredSkills.length) * 100
            );

        // Eligibility Status

        let eligibilityStatus = "";

        if (matchPercentage >= 80) {

            eligibilityStatus =
                "Highly Eligible";

        } else if (matchPercentage >= 50) {

            eligibilityStatus =
                "Eligible";

        } else {

            eligibilityStatus =
                "Need Improvement";
        }

        // Create Job Card

        const jobCard =
            document.createElement("div");

        jobCard.classList.add("job-card");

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
                <strong>Required Skills:</strong>
                ${job.skills.join(", ")}
            </p>

            <!-- Match Percentage -->

            <div class="match-badge">

                Match:
                ${matchPercentage}%

            </div>

            <!-- Eligibility -->

            <p class="eligibility-text">

                ${eligibilityStatus}

            </p>

            <!-- Missing Skills -->

            <p class="missing-skills">

                <strong>Missing Skills:</strong>

                ${missingSkills.length > 0
                ? missingSkills.join(", ")
                : "None"
            }

            </p>

            <button onclick="applyJob(${job.id})">

                Apply Now

            </button>
        `;

        jobsContainer.appendChild(jobCard);

    });

}

// Apply Job

// Apply Job Function

function applyJob(jobId) {

    // Find Selected Job

    const selectedJob =
        jobs.find(job => job.id === jobId);

    // Check Duplicate Application

    const alreadyApplied =
        user.applications.find(
            application =>
                application.jobTitle ===
                selectedJob.title
        );

    if (alreadyApplied) {

        alert(
            "You already applied for this job"
        );

        return;
    }

    // Skill Matching

    const userSkills =
        user.skills.map(skill =>
            skill.trim().toLowerCase()
        );

    const requiredSkills =
        selectedJob.skills.map(skill =>
            skill.trim().toLowerCase()
        );

    const matchedSkills =
        requiredSkills.filter(skill =>
            userSkills.includes(skill)
        );

    // Match Percentage Formula

    const matchPercentage =
        Math.round(
            (matchedSkills.length /
                requiredSkills.length) * 100
        );

    // Create Application Object

    const application = {

        id: Date.now(),

        jobTitle: selectedJob.title,

        company: selectedJob.company,

        location: selectedJob.location,

        salary: selectedJob.salary,

        status: "Applied",

        matchPercentage: matchPercentage,

        appliedDate:
            new Date().toLocaleDateString()
    };

    // Save Application
    // Add Application To User

    user.applications.push(application);
    // Save Current User

    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );

    // Update Users Array

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    users = users.map(existingUser => {

        if (existingUser.email === user.email) {

            return user;
        }

        return existingUser;
    });

    // Save Updated Users

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );


    // Success Message

    alert(
        `Application Submitted Successfully\n
        Match Percentage: ${matchPercentage}%`
    );
}
// Search Jobs

searchInput.addEventListener("input", () => {

    const searchValue =
        searchInput.value.toLowerCase();

    const filteredJobs =
        jobs.filter(job =>
            job.title.toLowerCase()
                .includes(searchValue)
        );

    displayJobs(filteredJobs);

});

// Filter Jobs

filterSelect.addEventListener("change", () => {

    const selectedSkill =
        filterSelect.value;

    if (selectedSkill === "All") {

        displayJobs(jobs);

        return;
    }

    const filteredJobs =
        jobs.filter(job =>
            job.skills.includes(selectedSkill)
        );

    displayJobs(filteredJobs);

});

// Initial Display

displayJobs(jobs);