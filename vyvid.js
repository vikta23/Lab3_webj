function showResultBase() {
    const name = document.getElementById("nameBase").value;
    const pages = parseInt(document.getElementById("pagesBase").value);
    const wb = new Workbook(name, pages);
    document.getElementById("resultBase").innerText = wb.printInfo();
}

function showResultChild() {
    const name = document.getElementById("nameChild").value;
    const pages = parseInt(document.getElementById("pagesChild").value);
    const cover = document.getElementById("coverChild").value;
    const zwb = new Zagal(name, pages, cover);
    document.getElementById("resultChild").innerText = zwb.printInfo();
}