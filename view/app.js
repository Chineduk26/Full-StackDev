const form = document.getElementById('jobForm');
const jobList = document.getElementById('jobList');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
     alert('Form submitted!');
    const job = {
        company: document.getElementById('company').value,
        role: document.getElementById('role').value,
        dateApplied: document.getElementById('dateApplied').value,
        status: document.getElementById('status').value,
        notes: document.getElementById('notes').value
    };

    await fetch('http://localhost:3000/api/jobs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(job)
});

    

    form.reset();
    loadJobs();
});

async function loadJobs() {
    const response = await fetch('http://localhost:3000/api/jobs');
    const jobs = await response.json();
    jobList.innerHTML = '';

    jobs.forEach(job => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${job.company}</td>
            <td>${job.role}</td>
            <td>${job.dateApplied}</td>
            <td>${job.status}</td>
            <td>${job.notes}</td>
            <td>
                <button onclick="editJob(${job.id})">Edit</button>
                <button onclick="deleteJob(${job.id})">Delete</button>
            </td>
        `;
        jobList.appendChild(row);
    });
}

async function deleteJob(id) {
    await fetch(`http://localhost:3000/api/jobs/${id}`, {
        method: 'DELETE'
    });
    loadJobs();
}

async function editJob(id) {
    const newStatus = prompt("Enter new status:");
    const newNotes = prompt("Enter new notes:");

    await fetch(`http://localhost:3000/api/jobs/${id}`, {
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, notes: newNotes })
    });

    loadJobs();
}

loadJobs();
