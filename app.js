// HOMEWORK 7 Tasks
// Define Variables for User Data
const name = "Kayleigh";
let hasDownloadedResume = false;

// Button Event

function myFunction() {
    alert ("Your resume is being downloaded sucessfully!");
    hasDownloadedResume = true;
    
    document.getElementById("mybtn").removeEventListener("click", myFunction);
}

document.getElementById("mybtn").addEventListener("click", myFunction);

// Greeting
function showGreeting(name) {
  return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

// When the page loads, display the greeting
window.onload = function() {
  const greetingText = showGreeting("Kayleigh");
  document.getElementById("greeting").textContent = greetingText;
};

// Deadline
function daysUntilDeadline(deadlineDate) {
  const today = new Date();
  const deadline = new Date(deadlineDate);

  const timeDifference = deadline - today; // milliseconds
  const daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

  return daysLeft;
}

// Hypothetical project due on December 6, 2025
const remainingDays = daysUntilDeadline("2025-12-06");
document.getElementById("deadline").textContent =
  "Days left until project deadline: " + remainingDays;


// HOMEWORK 8 TASKS

// Skill Input
const skillInput = document.getElementById("skillInput");
const addSkillBtn = document.getElementById("addSkillBtn");
const skillsList = document.getElementById("skillsList");

addSkillBtn.addEventListener("click", () => {
  const text = skillInput.value.trim();
  if(!text) return;
  
  const li = document.createElement("li");
  li.className= "card-body card h-100";
  li.textContent = text;
  skillsList.appendChild(li);

  skillInput.value = " ";
  skillInput.focus();
});

// Project Listings Loop

const projectTitles = ['Portfolio Upgrade', 'Final Project'];
const projectDescs  = ['Add DOM features', 'Student Task Manager'];
const projectDates  = ['2025-10-21', '2025-12-6']; 

const projectsEl = document.getElementById('projects');

for (let i = 0; i < projectTitles.length; i++) {
  const html = `
    <div class="col-md-4">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${projectTitles[i]}</h5>
          <p class="card-text">${projectDescs[i]}</p>
          <small class="text-muted">Deadline: ${projectDates[i]}</small>
        </div>
      </div>
    </div>`;
  projectsEl.insertAdjacentHTML('beforeend', html); // renders a card!
}

// Comparators and Equality - Deadlines

function statusFrom(deadlineStr) {
  const today = new Date();          
  const due   = new Date(deadlineStr); 
  return due > today ? 'Ongoing' : 'Completed';
}

// Re-render projects with the status badge
projectsEl.innerHTML = ''; // clear old cards first

for (let i = 0; i < projectTitles.length; i++) {
  const status = statusFrom(projectDates[i]);
  let badgeClass;
    if (status === 'Ongoing') {
      badgeClass = 'bg-success';
    } else {
      badgeClass = 'bg-secondary';
    }


  const html = `
    <div class="col-md-4">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">
            ${projectTitles[i]}
            <span class="badge ${badgeClass} ms-2">${status}</span>
          </h5>
          <p class="card-text">${projectDescs[i]}</p>
          <small class="text-muted">Deadline: ${projectDates[i]}</small>
        </div>
      </div>
    </div>`;
  projectsEl.insertAdjacentHTML('beforeend', html); 
}

// Resume Tracker

// --- Download Tracker ---
let downloads = 0;
const dlBtn   = document.getElementById('mybtn');
const dlCount = document.getElementById('dlCount');

if (dlBtn && dlCount) {
  dlBtn.addEventListener('click', () => {
  
    downloads++;
    dlCount.textContent = downloads;

  });
}


// Education and Experiences Table

const experience = [
  { role: 'Cashier', company: 'Safeway', start: '2025-05', end: 'Present' },

];

const education = [
  { school: 'Northern Arizona University', program: 'Cybersecurity', start: '2024', end: '2028' },
  
];

function tableHTML(columns, rows) {
  const thead = `<thead><tr>${columns.map(c => `<th>${c.label}</th>`).join('')}</tr></thead>`;
  const tbody = `<tbody>${
    rows.map(r => `<tr>${columns.map(c => `<td>${r[c.key] ?? ''}</td>`).join('')}</tr>`).join('')
  }</tbody>`;
  return `<table class="table table-striped table-bordered">${thead}${tbody}</table>`;
}


document.getElementById('expWrap').innerHTML = tableHTML(
  [
    { label: 'Role',    key: 'role'    },
    { label: 'Company', key: 'company' },
    { label: 'Start',   key: 'start'   },
    { label: 'End',     key: 'end'     },
  ],
  experience
);


document.getElementById('eduWrap').innerHTML = tableHTML(
  [
    { label: 'School',  key: 'school'  },
    { label: 'Program', key: 'program' },
    { label: 'Start',   key: 'start'   },
    { label: 'End',     key: 'end'     },
  ],
  education
);




