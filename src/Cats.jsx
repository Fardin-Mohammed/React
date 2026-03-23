export function Cats() {
  fetch('https://mediacollege.dev/api/cats/')
    .then(res => res.json()) 
    .then(data => {
      const sansa = data.find(cat => cat.name === "Sansa");

      if (sansa) {
        const img = document.createElement('img');

        img.src = sansa.img; 
        img.alt = sansa.name;

        document.body.appendChild(img);
      } else {
        console.error("Arya kon niet gevonden worden in de data.");
      }
    })
    .catch(err => console.error("Er ging iets mis met de fetch:", err));
}