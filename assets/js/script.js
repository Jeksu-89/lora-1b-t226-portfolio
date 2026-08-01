// Header Scroll Visibility Logic with Debouncing
let lastScrollY = window.scrollY; // Store the initial scroll position
let scrollTimeout;

window.addEventListener("scroll", () => {
    clearTimeout(scrollTimeout); // Clear previous timeout
    scrollTimeout = setTimeout(() => {
        const header = document.getElementById("header");
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY) {
            header.classList.add("hidden"); // Hide header
        } else {
            header.classList.remove("hidden"); // Show header
        }

        lastScrollY = currentScrollY; // Update the last scroll position
    }, 100); // 100ms debounce for better performance
});

// Skill Data
const technicalSkills = [
    { name: "C/C++", level: "intermediate" },
    { name: "JavaScript", level: "beginner" },
    { name: "HTML & CSS", level: "intermediate" },
  ];

  const softSkills = [
    { name: "Communication", level: "advanced" },
    { name: "Teamwork", level: "advanced" },
    { name: "Problem Solving", level: "intermediate" },
    { name: "Adaptability", level: "advanced" },
  ];

  // Function to Render Skills
  function renderSkills(containerId, skills) {
    const container = document.getElementById(containerId);
    skills.forEach(skill => {
      const skillDiv = document.createElement("div");
      skillDiv.classList.add("skill");
      skillDiv.innerHTML = `
        <div class="skill-name">${skill.name}</div>
        <div class="skill-level">
          <span class="${skill.level}"></span>
        </div>
      `;
      container.appendChild(skillDiv);
    });
  }

  // Render Skills Dynamically
  renderSkills("technical-skills", technicalSkills);
  renderSkills("soft-skills", softSkills);