

const home_btn = document.querySelector("#home-btn")
const content = document.querySelector("#content")


home_btn.addEventListener("click",()=>{
    
content.innerHTML = '';

const heading1 = document.createElement("h1");
const heading3 = document.createElement("h3");

const p = document.createElement("p");

heading3.textContent = `Seasonal & Regional Ethiopian Kitchen`

heading1.textContent = 'Abebes Dining'
p.textContent = `Rooted in timeless heritage recipes and fresh local harvests, our kitchen brings slow-simmered wots, freshly baked teff injera, and warm gursha hospitality together under one roof.`








content.appendChild(heading1)
content.appendChild(heading3)
content.appendChild(p)


// home_btn.disabled =true;
// menu_btn.disabled = false;

})