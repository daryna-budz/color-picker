
const colorBtn = document.getElementById("color-button");


colorBtn.addEventListener("click", function(e){
    e.preventDefault();
    const color = document.getElementById("color-block").value.slice(1);
    const mode = document.getElementById("scheme-mode").value;

    fetch (`https://www.thecolorapi.com/scheme?hex=${color}&mode=${mode}&count=5`)
         .then(response => response.json())
         .then(data =>{
            renderColors(data.colors)
         })
})


function renderColors(colors){
    const schemeEl = document.getElementById("color-scheme");
    schemeEl.innerHTML =``;

    colors.forEach(color => {
        schemeEl.innerHTML+= `
            <div class="color">
               <div class="color-box" style="background-color: ${color.hex.value}"></div>
               <p>${color.hex.value}</p>
            </div>
        `;
    });
}