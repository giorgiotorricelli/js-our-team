const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];


const cardMembri = document.querySelector('.members-card');

function innerMembers(array) {
  let stringTemp = '';

  for (let i = 0; i < array.length; i++) {
    stringTemp += ` <div class="member-box col-sm-6 col-md-4 p-2 d-flex flex-column">
                      <div class="img-wrapper align-self-center mb-3">
                          <img class="img-fluid img-member" src="${array[i].img}" alt="person${i}">
                      </div>
                      <div class="info-wrapper">
                          <h3 class="name">${array[i].name}</h3>
                          <p class="role text-body-tertiary ">${array[i].role}</p>
                          <a href="#" class="email">${array[i].email}</a>
                      </div>
                    </div>
    `;
  }

  cardMembri.innerHTML = stringTemp;
}

innerMembers(teamMembers);

