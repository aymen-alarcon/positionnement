let matches = [
  {
    id: 1,
    equipe1: "FC GenV",
    equipe2: "OC Youssoufia",
    date: "15/03/2025",
    heure: "20:00",
    stade: "Stade Mohammed V",
    prix: {
      tribune: 200,
      virage: 100,
      pelouse: 50,
    },
  },
  {
    id: 2,
    equipe1: "FC GenV",
    equipe2: "FC Bayern",
    date: "22/03/2025",
    heure: "18:00",
    stade: "Stade Mohammed V",
    prix: {
      tribune: 250,
      virage: 120,
      pelouse: 60,
    },
  },
  {
    id: 3,
    equipe1: "FC GenV",
    equipe2: "Madrid CF",
    date: "05/04/2025",
    heure: "21:00",
    stade: "Stade Mohammed V",
    prix: {
      tribune: 300,
      virage: 150,
      pelouse: 80,
    },
  },
];

let list = document.getElementById("matches-list");
list = document.createElement("div");
list.id = "matches-list";
list.className = "container my-3";
document.querySelector(".next-match-section").appendChild(list);

list.innerHTML = "";
matches.forEach(match => {
  let card = document.createElement("div");
  card.className = "card mb-3 shadow-sm";

  card.innerHTML = `
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start">
            <div>
                <h5 class="card-title mb-1">${match.equipe1} <span class="text-muted">vs</span> ${match.equipe2}</h5>
                <p class="card-text mb-1">
                    <strong>Date :</strong> ${match.date} &nbsp;&nbsp; 
                    <strong>Heure :</strong> ${match.heure}
                </p>
                <p class="card-text mb-2">
                    <strong>Stade :</strong> ${match.stade}
                </p>
                <div class="small">
                    <strong>Tarifs :</strong>
                    <span class="badge bg-light text-dark border me-1">Tribune: ${match.prix.tribune} DH</span>
                    <span class="badge bg-light text-dark border me-1">Virage: ${match.prix.virage} DH</span>
                    <span class="badge bg-light text-dark border">Pelouse: ${match.prix.pelouse} DH</span>
                </div>
            </div>
            <a href="" class="text-decoration-none">Réserver Ce Match</a>
        </div>
      </div>
    `;
  list.appendChild(card);
});

let form = document.forms["form"]

document.addEventListener("submit", (event)=>{
    event.preventDefault();

    document.querySelector(".error-name").textContent = "";
    document.querySelector(".error-email").textContent = "";
    document.querySelector(".error-phone").textContent = "";
    document.querySelector(".error-match").textContent = "";
    document.querySelector(".error-cat").textContent = "";
    document.querySelector(".error-nb").textContent = "";
    document.querySelector(".error-cmt").textContent = "";
    document.querySelector(".error-checkbox").textContent = "";

    if (form.name.value.trim().length < 2) {
        document.querySelector(".error-name").innerHTML = "less than 2 chars"    
    }else{
        document.querySelector(".correct-name").innerHTML = "Now All good to go"
    }

    if (form.phone.value.trim().length !== 10) {
        document.querySelector(".error-phone").innerHTML = "it should be 10"    
    }else{
        document.querySelector(".correct-phone").innerHTML = "Now All good to go"
    }
    
    if (form.match.value === "" ) {
        document.querySelector(".error-match").innerHTML = "you need to chose a game"    
    }else{
        document.querySelector(".correct-match").innerHTML = "Now All good to go"
    }
    
    if (!form.checkbox.checked) {
        document.querySelector(".error-checkbox").innerHTML = "you need to check the box first"    
    }else{
        document.querySelector(".correct-checkbox").innerHTML = "Now All good to go"
    }

    if (!Array.from(categoryRadios).some(radio => radio.checked)) {
        document.querySelector(".error-cat").innerHTML = "you need to chose a category"    
    }else{
        document.querySelector(".correct-cat").innerHTML = "Now All good to go"
    }

    if (form.nbr-tickets < 1 || form.nbr-tickets > 10) {
        document.querySelector(".error-nb").innerHTML = "the price should be between 1 and 10"
    }else{
        document.querySelector(".correct-nb").innerHTML = "Now All good to go"
    }
})
