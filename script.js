function change() {
    let clr = "#" + Math.floor(Math.random() * 16777215).toString(16);
    document.body.style.backgroundColor = clr;
    document.getElementById("btn").innerText = clr;
}