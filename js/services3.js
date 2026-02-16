//console.log("js is started")
const services = [
  {
    id: 1,
    title: "Problemas digestivos",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    id: 2,
    title: "Saúde Hormonal",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    id: 3,
    title: "Bem-estar mental",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    id: 4,
    title: "Cuidados Pediátricos",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    id: 5,
    title: "Autoimune e Inflamação",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    id: 6,
    title: "Saúde do Coração",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
];
// generate servics card
function generate(service){
    return `
    <div class="bg-white shadow-lg hover:scale-105 transition all duration-300 rounded-lg
    cursor-pointer overflow-hidden">
    <div class="p-6 text-center">
    <img src=./images/service-icon.png alt="servics-icon">
    <h3 class="text-lg font-semibold my-4"> ${service.title} </h3>
    <p class="text-gray-700 mb-4">${service.description} </p>
    </div>
    </div>
    `;
}
//console.log(services);

//every part are show separate by using maping
const servicecontainer = document.getElementById("service-container");
// divr vitore ja ase ta akane show korbe
//console.log(servicecontainer.innerHTML);

// object destructure
servicecontainer.innerHTML = services.map((service) => generate(service)).join(" ");
//console.log(servicecontainer.innerHTML);
