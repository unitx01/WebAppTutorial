//Slides the title to the right, then puts it back
function moveTitle() {
    let title = document.getElementById("title");
    let position = 0;

    let timer = setInterval(function () {
        position += 2;
        title.style.transform = "translateX(" + position + "px)";

        if (position >= 200) {
            clearInterval(timer);
            title.style.transform = "translateX(0px)";
        }
    }, 10);
}