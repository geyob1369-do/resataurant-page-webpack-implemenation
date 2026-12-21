import "./style.css";
import profile from "./images/profile.png" //image that is pointing to the emitted URL

const img = document.createElement("img");

img.src = profile;
img.alt = "Student profile";

document.body.appendChild(img);