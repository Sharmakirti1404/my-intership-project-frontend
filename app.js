fetch("http://localhost:8080/api/jobs")
  .then(response => response.json())
  .then(data => {
    let jobList = document.getElementById("jobList");
    jobList.innerHTML = data.map(job => `<p><b>${job.title}</b>: ${job.description}</p>`).join("");
  });