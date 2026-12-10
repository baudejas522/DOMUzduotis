const tasks = [
  {
    title: "Paruošti pristatymą",
    description: "Užbaigti tinklų temą",
    date: "2026-12-03",
    dueDate: "2026-12-07",
    priority: "Aukštas"  },
  {
    title: "Pateikti laboratorinį",
    description: "Sutvarkyti topologiją",
    date: "2026-12-02",
    dueDate: "2026-12-08",
    priority: "Aukštas"  },
  {
    title: "Pakartoti algoritmus",
    description: "Išspręsti 5 uždavinius",
    date: "2026-12-04",
    dueDate: "2026-12-06",
    priority: "Vidutinis"  },
  {
    title: "Perskaityti skyrių",
    description: "Duomenų reprezentavimas",
    date: "2026-12-05",
    dueDate: "2026-12-11",
    priority: "Žemas"  },
  {
    title: "Atlikti savikontrolę",
    description: "Pasitikrinti sąvokas",
    date: "2026-12-06",
    dueDate: "2026-12-15",
    priority: "Vidutinis"  },
];


//GLOBAL
const tbody = document.querySelector(".taskList") // tbody randu pagal klase
let tasksCount = 0 // skaiciuoju uzduotis
let todayCount = 0 // skaiciu kiek siandien
let late = 0 // skaiciuoju kiek veluoja


//Datos
const date = new Date()
const year = date.getFullYear() // pilni metai
const month = String(date.getMonth() + 1).padStart(2, "0") // pasiimiau is praeitos uzduotes (menuo)
const day = String(date.getDate()).padStart(2, "0") // pasiimiau is praeitos uzduotes (diena)
const fullDate = `${year}-${month}-${day}` // isvedziau pilnus metus menesi diena


tasks.forEach((task) =>
  {
  tasksCount ++ // skaiciuoja kiek uzduociu
  const tr = document.createElement("tr") // sukuriam tr elementus

  // td.textContent = cia kaip bandziau daryt praeitus kartus 
  // `${task.title} ${task.description} ${task.date} ${task.dueDate}
  //  ${task.priority}` ----- naudojau sita, bet dejo kablelius = Object.values(task)
  tr.innerHTML =  // kiekviena dejau i atskira paskui 
        `<td>${task.title}</td>  
        <td>${task.description}</td>
        <td>${task.date}</td>
        <td>${task.dueDate}</td>
        <td>${task.priority}</td>`
  tbody.appendChild(tr) // pridedu i table 
  

  if(task.dueDate < fullDate)
    {
      tr.classList = "past"; // is css pasiimiau spalvas
      late++
    }
    else if(task.dueDate === fullDate )
      {
      tr.classList = "today" // is css pasiimiau spalvas
      todayCount++
    }
    else
      {
      tr.classList = "notPast" // is css pasiimiau spalvas
    }
});

document.querySelector(".grupeOne p").textContent = tasksCount // paverciau p i textContent kad rasytu skaicius
document.querySelector(".grupeTwo p").textContent = todayCount // paverciau p i textContent kad rasytu skaicius
document.querySelector(".grupeThree p").textContent = late // paverciau p i textContent kad rasytu skaicius















