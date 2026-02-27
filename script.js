function recommendCrop() {

    let soil = document.getElementById("soil").value;
    let season = document.getElementById("season").value;
    let result = "";

    if (soil === "black" && season === "kharif") {
        result = "Recommended Crop: Cotton 🌱";
    }
    else if (soil === "red" && season === "rabi") {
        result = "Recommended Crop: Groundnut 🌾";
    }
    else {
        result = "Recommended Crop: Rice 🌾";
    }

    document.getElementById("result").innerHTML = result;
}