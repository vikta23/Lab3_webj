document.getElementById("cutText").addEventListener("click", () => {
    const divs = document.querySelectorAll(".text-block");

    divs.forEach(div => {
        let text = div.textContent.trim();

        if (text.length > 10) {
            div.textContent = text.substring(0, 10) + "...";
        }
        div.classList.add("shortened");
    });
});
