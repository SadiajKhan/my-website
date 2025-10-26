// ALERT SEC

if (window.location.pathname.includes("index.html"))
 {

      Swal.fire({
        title: 'Welcome!',
        text: 'Karachi Cattle Ranch A legacy of excellence in cattle farming!',
        imageUrl: "./IMAGES/website-logo.jpg", 
        imageWidth: 80,
        imageHeight: 80,
        confirmButtonText: 'Go to The Site',
        showCancelButton: true,
        cancelButtonText: 'learn more ',
        background: '#ffffff',
        color: '#333',
        confirmButtonColor: '#2ecc71',
        cancelButtonColor: '#3498db',
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire(
            'ThankYou',
            'For comming on this webSite',
            'success'
          );
        } else if (result.dismiss === Swal.DismissReason.cancel) {

        }
      });

    };

    // New Arrival Sec

var animals = [
  { name: "Holstein friesian", img: "./IMAGES/Holstein friesian.jpeg" },
  { name: "Brahman catte", img: "./IMAGES/Brahman catte.jpeg" },
  { name: "Bull (Sahiwal)", img: "./IMAGES/Bull (Sahiwal).jpeg" },
  { name: "Angus cattle", img: "./IMAGES/Angus cattle.jpeg" },
  { name: "Jersey cattle", img: "./IMAGES/Jersey cattle.webp" },
  { name: "Beetal Goa", img: "./IMAGES/Beetal Goa.jpeg" },
  { name: "Australian Cow", img: "./IMAGES/Australian Cow.jpeg" },
  { name: "Kamori Goat", img: "./IMAGES/Kamori Goat.jpeg" },
  { name: "Bull (Sahiwal)", img: "./IMAGES/Bull (Sahiwal).jpeg" },
  { name: "Calf (New Born)", img: "./IMAGES/Calf (New Born).jpeg" }
];

var index = 0; 

function showAnimals() {
  var container = document.getElementById("newArrivalCont");

  if (index < animals.length) {
   var card = `
      <div class="animal-card">
        <img src="${animals[index].img}" alt="${animals[index].name}">
        <h3>${animals[index].name}</h3>
      </div>
    `;
    container.innerHTML += card;
    index++;
  } else {
Swal.fire({
  title: "All Animals Are Added!",
  icon: "success"
});
  }
}

document.getElementById("loadMoreBtn").addEventListener("click", showAnimals);


