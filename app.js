function addCard() {
    var name = document.getElementById("name").value;
    var clas = document.getElementById("Course").value;
    var time = document.getElementById("time").value;

    if (!name || !clas || !time) {
        alert("Please fill all fields");
        return;
    }

    var card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
    <h3>${name}</h3>
    <div class='meta'><b>Course:</b> ${clas}</div>
    <div class='meta'><b>Timing:</b> ${time}</div>
  `;

    document.getElementById("cards").appendChild(card);

    document.getElementById("name").value = "";
    document.getElementById("Course").value = "";
    document.getElementById("time").value = "";
}