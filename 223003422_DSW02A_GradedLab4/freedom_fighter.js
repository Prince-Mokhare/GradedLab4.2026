const pictures = document.querySelectorAll("#pics img");
const favourites = document.getElementById("favourites");
const actions = document.getElementById("actions");
const counter = document.getElementById("remaining");
const pics = document.getElementById("pics");


let Counting = 0;
let totalImages = pictures.length;
const originalPositions = {};

pictures.forEach((img, index) => {
    originalPositions[img.src] = index;
    img.title = img.alt;
    img.addEventListener("click", function (){

        if (img.classList.contains("selected")) 
         return;

        favourites.appendChild(img);
        img.classList.add("selected");
        Counting++;

        const li = document.createElement("li");
        li.textContent = `Moved ${img.getAttribute("src")} to favorites`;
        actions.appendChild(li);
        alert(`Image ${index + 1} selected as favorite number ${Counting}`);

        if (Counting === totalImages){
            alert("All images are selected!");
        }
        updateCounter();
    });
});

function updateCounter(){
counter.textContent = `${totalImages - Counting} images remaining`;
}
updateCounter();

favourites.addEventListener("click", function (e){
    if (e.target.tagName === "IMG") {
        let pic = e.target;
        pic.classList.remove("selected");
        pics.appendChild(pic);

        Counting--;

        const li = document.createElement("li");
        li.textContent = `Reverted ${pic.getAttribute("src")} back to the main list`;
        actions.appendChild(li);
        updateCounter();
    }
});
