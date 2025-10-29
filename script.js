var ispArr = [];
ispArr[0] = {
    name: "Математика",
    date: "2025-10-23",
    room: "101"
}

ispArr[1] = {
    name: "Фізика",
    date: "2025-10-22",
    room: ""
}

ispArr[2] = {
    name: "Хімія",
    date: "2025-10-24",
    room: "303"
}

ispArr[3] = {
    name: "Історія",
    date: "2025-10-21",
    room: ""
}

ispArr[4] = {
    name: "Література",
    date: "2025-10-05",
    room: "104"
}

ispArr[5] = {
    name: "Фізкультура",
    date: "2025-10-25",
    room: "115"
}

var html = "";

function ras_Diff_Days(text) {
    var currentDate = new Date();
    var date1 = new Date(text.replace(/(\d+).(\dt).(\d+)/, '$3/$2/$1'));
    var timeDiff = Math.abs(currentDate.getTime() - date1.getTime());
    var daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) - 1;
    return daysDiff;
}

function vivod(item, i, array) {
    var text = item.date;
    var diffDays = ras_Diff_Days(text);

    var today = new Date();
    var examDate = new Date(text);
    var rowStyle = "";
    var status = "";

    if (diffDays === 1) {
        rowStyle = "background:yellow;";
        status = "Сьогодні консультація";
    } else if (diffDays === 0) {
        rowStyle = "background:red; color: white;";
        status = "Сьогодні іспит";
    } else if (examDate < today) {
        rowStyle = "background:green; color: white;";
        status = "Іспит було проведено";
    }
    else {
        return;
    }

    html += "<tr style='" + rowStyle + "'>";
    html += "<td>" + item.name + "</td>";
    html += "<td>" + item.date + "</td>";

    if (!item.room) {
        html += "<td><em>Невідоме місце проведення консультації/іспиту</em></td>";
    } else {
        html += "<td>" + item.room + "</td>";
    }

    html += "<td>" + status + "</td>";
    html += "</tr>";
}


function ras() {
    html = `
    <table class="b-table">
      <tr>
        <th>Назва предмету</th>
        <th>Дата іспиту</th>
        <th>Аудиторія</th>
        <th>Термін</th>
      </tr>
    `;

    ispArr.forEach(vivod);

    html += "</table>";

    document.getElementById("rezult").innerHTML =
        html.includes("<tr") ? html : "<p>Немає подій на сьогодні чи завтра.</p>";}

