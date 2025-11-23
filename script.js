document.getElementById("plantForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("plantName").value;
    const height = document.getElementById("plantHeight").value;
    const photo = document.getElementById("plantPhoto").files[0];

    const reader = new FileReader();
    reader.onload = function(){
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${name}</h3>
            <p>Altura: ${height} cm</p>
            <img src="${reader.result}">
        `;

        document.getElementById("plantList").appendChild(card);
    };

    if(photo){
        reader.readAsDataURL(photo);
    }
});
