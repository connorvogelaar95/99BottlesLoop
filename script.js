function singSong() {

    var area = document.getElementById("main");
    area.innerHTML = "";

    var count = 99;

    while (count >= 1) {

        area.innerHTML += count + " bottles of beer on the wall, " + count + " bottles of beer.<br>";

        var next = count - 1;

        if (next > 0) {
            area.innerHTML += "Take one down and pass it around, " + next + " bottles of beer on the wall.<br><br>";
        } else {
            area.innerHTML += "Take one down and pass it around, no more bottles of beer on the wall.<br><br>";
        }

        count = count - 1;
    }

    area.innerHTML += "No more bottles of beer on the wall, no more bottles of beer.<br>";
    area.innerHTML += "Go to the store and buy some more, 99 bottles of beer on the wall.";
}

singSong();