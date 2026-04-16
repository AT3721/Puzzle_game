function checkWin() {
    let win1 = document.getElementById("picture1").getAttribute("data-name");
    let win2 = document.getElementById("picture2").getAttribute("data-name");
    let win3 = document.getElementById("picture3").getAttribute("data-name");

    if (win1 == win2 && win1 == win3) {
        document.getElementById("winBo").style.border = "5px solid red";
        document.getElementById("winBo").style.boxShadow = " 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)";

    }
    else {
        document.getElementById("winBo").style.border = "";
    }
}
function doiAnh(idCuaAnh, viTriManh) {
    let anh = document.getElementById(idCuaAnh);
    let dataName = anh.getAttribute("data-name");

    if (dataName == "1") {
        anh.setAttribute("src", "Image/Sung2-" + viTriManh + ".png");
        anh.setAttribute("data-name", 2)
    } else if (dataName == "2") {
        anh.src = "Image/Sung3-" + viTriManh + ".png";
        anh.setAttribute("data-name", 3);
    } else {
        anh.src = "Image/Sung1-" + viTriManh + ".png";
        anh.setAttribute("data-name", 1);
    }

    checkWin();
}
