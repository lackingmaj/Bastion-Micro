var canvas, ctx;
var bridgeImg;
var imageHeight = 200;
var bastion;
var temple;
var pie;
var interface = true
var dtp = false
var py = false
var rout = false

window.addEventListener("DOMContentLoaded", function (e) {
  init();
  init();
});

function init() {
    var doResize = function () {
        var canvas = document.getElementById("canvas");
        canvas.width = window.innerWidth - 7.5;
        canvas.height = window.innerHeight - 19;
  };
  window.addEventListener("resize", doResize);
  doResize();

  document.addEventListener("mousedown", handleMouseDown);

  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");

  bridgeImg = document.createElement("img");
  bridgeImg.src = "Images2/bridge.png"
  stablesImg = document.createElement("img");
  stablesImg.src = "Images2/stables.png"
  treasureImg = document.createElement("img");
  treasureImg.src = "Images2/treasure.png"
  housingImg = document.createElement("img");
  housingImg.src = "Images2/housing.png"
  bastionTextImg = document.createElement("img");
  bastionTextImg.src = "Images2/bastion_text.png"
  bridgeTextImg = document.createElement("img")
  bridgeTextImg.src = "Images2/bridgeText.png"
  stablesTextImg = document.createElement("img")
  stablesTextImg.src = "Images2/stablesText.png"
  treasureTextImg = document.createElement("img")
  treasureTextImg.src = "Images2/treasureText.png"
  housingTextImg = document.createElement("img")
  housingTextImg.src = "Images2/housingText.png"
  dtTextImg = document.createElement("img")
  dtTextImg.src = "Images2/dtText.png"
  dtImg = document.createElement("img")
  dtImg.src = "Images2/dtImg.png"
  XdtImg = document.createElement("img")
  XdtImg.src = "Images2/XdtImg.png"
  yesImg = document.createElement("img")
  yesImg.src = "Images2/yes.png"
  noImg = document.createElement("img")
  noImg.src = "Images2/no.png"
  pierayImg = document.createElement("img")
  pierayImg.src = "Images2/pieray.png"
  pie1Img = document.createElement("img")
  pie1Img.src = "Images2/pie1.png"
  pie2Img = document.createElement("img")
  pie2Img.src = "Images2/pie2.png"
  soogImg = document.createElement("img")
  soogImg.src = "Images2/soog.png"
  dkImg = document.createElement("img")
  dkImg.src = "Images2/dk.png"
  ttgImg = document.createElement("img")
  ttgImg.src = "Images2/ttg.png"
  doubletripleImg = document.createElement("img")
  doubletripleImg.src = "Images2/doubletriple.png"
  tripletripleImg = document.createElement("img")
  tripletripleImg.src = "Images2/tripletriple.png"
  manhuntImg = document.createElement("img")
  manhuntImg.src = "Images2/manhunt.png"
  topdownImg = document.createElement("img")
  topdownImg.src = "Images2/topdown.png"
  routeImg = document.createElement("img")
  routeImg.src = "Images2/routeText.png"
  dktextImg = document.createElement("img")
  dktextImg.src = "Images2/dkText.png"
  soogtextImg = document.createElement("img")
  soogtextImg.src = "Images2/soogtext.png"
  manhunttextImg = document.createElement("img")
  manhunttextImg.src = "Images2/manhunttext.png"
  topdowntextImg = document.createElement("img")
  topdowntextImg.src = "Images2/topdowntext.png"
  ttgtextImg = document.createElement("img")
  ttgtextImg.src = "Images2/ttgtext.png"
  doubletripletextImg = document.createElement("img")
  doubletripletextImg.src = "Images2/doubletripletext.png"
  tripletripletextImg = document.createElement("img")
  tripletripletextImg.src = "Images2/tripletripletext.png"
  arrowImg = document.createElement("img")
  arrowImg.src = "Images2/arrow.png"
  drawStartScreen();
}

function drawStartScreen() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bridgeImg, 10, screen.height / 2 - imageHeight / 3, screen.width / 5, imageHeight);
    ctx.drawImage(stablesImg, 410, screen.height / 2 - imageHeight / 3, screen.width / 5, imageHeight);
    ctx.drawImage(treasureImg, 810, screen.height / 2 - imageHeight / 3, screen.width / 5, imageHeight);
    ctx.drawImage(housingImg, 1210, screen.height / 2 - imageHeight / 3, screen.width / 5, imageHeight);
    ctx.drawImage(bastionTextImg, 110, 50, 1062 * 1.2, 92 * 1.2);
    ctx.drawImage(bridgeTextImg, 25, 270, 301 * 0.9, 92 * 0.9);
    ctx.drawImage(stablesTextImg, 410, 270, 346 * 0.9, 83 * 0.9);
    ctx.drawImage(treasureTextImg, 760, 270, 445 * 0.9, 83 * 0.9);
    ctx.drawImage(housingTextImg, 1210, 270, 355 * 0.9, 92 * 0.9);
}

function lockInputFor(ms) {
  inputLocked = true;
  setTimeout(() => inputLocked = false, ms);
}
function text(text1, x, y, color) {
    ctx.font = "bold 48px Minecraftia";
    ctx.strokeStyle = "#000000"
    ctx.lineWidth = 8;
    ctx.strokeText(text1, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text1, x, y);
}
function dt() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(dtTextImg, -3, 50, 1535, 92);
    ctx.drawImage(dtImg, 150, 325, 500, 300);
    ctx.drawImage(XdtImg, 900, 325, 500, 300);
    ctx.drawImage(yesImg, 275, 200, 175 * 1.3, 83 * 1.3);
    ctx.drawImage(noImg, 1075, 200, 121 * 1.3, 83 * 1.3);
    ctx.drawImage(arrowImg, 10, canvas.height - 83 * 1.3 + 10), 121 * 1.3, 83 * 1.3;
    dtp = true
}
function pieray() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(pierayImg, 120, 50, 1064 * 1.2, 92 * 1.2);
    ctx.drawImage(pie1Img, 150, 325, 500, 300);
    ctx.drawImage(pie2Img, 900, 325, 500, 300);
    ctx.drawImage(yesImg, 275, 200, 175 * 1.3, 83 * 1.3);
    ctx.drawImage(noImg, 1075, 200, 121 * 1.3, 83 * 1.3);
    py = true
}
function route() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(routeImg, 50, 50, 1298 * 1.1, 92 * 1.1);
    py = false
    rout = true
    if (bastion === "Treasure") {
        routee = "treasure"
        steps();
    }
    else if (bastion === "Bridge") {
        ctx.drawImage(dkImg, 100, 325, 500, 300);
        ctx.drawImage(soogImg, 900, 325, 500, 300);
        ctx.drawImage(dktextImg, 60, 200, 581, 92);
        ctx.drawImage(soogtextImg, 1025, 200, 229, 92);
    }
    else if (bastion === "Stables") {
        ctx.drawImage(ttgImg, 20, 325, 1919 * 0.225, 1079 * 0.225);
        ctx.drawImage(doubletripleImg, 550, 325, 1919 * 0.225, 1079 * 0.225);
        ctx.drawImage(tripletripleImg, screen.width - 1919 * 0.225 - 40, 325, 1919 * 0.225, 1079 * 0.225);
        ctx.drawImage(ttgtextImg, 20, 235, 618 * 0.7, 92 * 0.7);
        ctx.drawImage(doubletripletextImg, 560, 235, 599 * 0.7, 92 * 0.7);
        ctx.drawImage(tripletripletextImg, 1080, 235, 563 * 0.7, 92 * 0.7);
    }
    else if (bastion === "Housing") {
        ctx.drawImage(manhuntImg, 100, 325, 500, 300);
        ctx.drawImage(topdownImg, 900, 325, 500, 300);
        ctx.drawImage(manhunttextImg, 160, 200, 373, 83);
        ctx.drawImage(topdowntextImg, 935, 200, 437, 92);
    }
}
function steps() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    text(bastion + ">" + temple + ">" + pie + ">" + routee, 10, 100, "#ff0000")
    if (bastion === "Bridge") {
        stepsBridge()
    }
    else if (bastion === "Stables") {
        stepsStables()
    }
    else if (bastion === "Treasure") {
        stepsTreasure()
    }
    else if (bastion === "Housing") {
        stepsHousing()
    }
}

function stepsBridge() {
    if (temple === "temple") {
        if (pie === "pie ray") {
            if (routee === "donkey kong") {
                text("COMING SOON", 20, 500, "#ff0000");
            }
            else {
                text("COMING SOON", 20, 500, "#ff0000");
            }
        }
        else {
            if (routee === "donkey kong") {
                text("COMING SOON", 20, 500, "#ff0000");
            }
            else {
                text("COMING SOON", 20, 500, "#ff0000");
            }
        }
    }
}
function handleMouseDown(e) {
    if (interface === true) {
        if (e.clientX >= 10 && e.clientX <= screen.width / 5 + 10 &&
        e.clientY >= screen.height / 2 - imageHeight / 3 && e.clientY <= (screen.height / 2 - imageHeight / 3) + imageHeight) {
        bastion = "Bridge"
        interface = false
        dt();
        return;
        }
    }
    if (interface === true) {
        if (e.clientX >= 410 && e.clientX <= 410 + screen.width / 5 &&
        e.clientY >= screen.height / 2 - imageHeight / 3 && e.clientY <= (screen.height / 2 - imageHeight / 3) + imageHeight) {
        bastion = "Stables"
        interface = false
        dt();
        return;
        }
    }
    if (interface === true) {
        if (e.clientX >= 810 && e.clientX <= 810 + screen.width / 5 &&
        e.clientY >= screen.height / 2 - imageHeight / 3 && e.clientY <= (screen.height / 2 - imageHeight / 3) + imageHeight) {
        bastion = "Treasure"
        interface = false
        dt();
        return;
        }
    }
    if (interface === true) {
        if (e.clientX >= 1210 && e.clientX <= 1210 + screen.width / 5 &&
        e.clientY >= screen.height / 2 - imageHeight / 3 && e.clientY <= (screen.height / 2 - imageHeight / 3) + imageHeight) {
        bastion = "Housing"
        interface = false
        dt();
        return;
        }
    }

    if (dtp === true) {
        if (e.clientX >= 150 && e.clientX <= 650 &&
        e.clientY >= 325 && e.clientY <= 625) {
        dtp = false
        temple = "temple"
        pieray();
        return;
        }
    }
    if (dtp === true) {
        if (e.clientX >= 900 && e.clientX <= 1400 &&
        e.clientY >= 325 && e.clientY <= 625) {
        dtp = false
        temple = "not temple"
        pieray();
        return;
        }
    }
    if (py === true) {
        if (e.clientX >= 150 && e.clientX <= 650 &&
        e.clientY >= 325 && e.clientY <= 625) {
        py = false
        pie = "pie ray"
        route();
        return;
        }
    }
    if (py === true) {
        if (e.clientX >= 900 && e.clientX <= 1400 &&
        e.clientY >= 325 && e.clientY <= 625) {
        py = false
        pie = "no pie ray"
        route();
        return;
        }
    }

    if (rout === true) {
        // bridge route
        if (bastion === "Bridge") {
            // ctx.drawImage(dkImg, 100, 325, 500, 300);
            // donkey kong
            if (e.clientX >= 100 && e.clientX <= 600 &&
            e.clientY >= 325 && e.clientY <= 625) {
                rout = false
                routee = "donkey kong"
                steps();
                return;
            }
            // ctx.drawImage(soogImg, 900, 325, 500, 300);
            // soog
            else if (e.clientX >= 900 && e.clientX <= 1400 &&
            e.clientY >= 325 && e.clientY <= 625) {
                rout = false
                routee = "soog"
                steps();
                return;
            }
        }
        // stables route
        else if (bastion === "Stables") {
            // ctx.drawImage(ttgImg, 10, 325, 500, 300);
            // ttg
            if (e.clientX >= 10 && e.clientX <= 600   &&
            e.clientY >= 325 && e.clientY <= 625) {
                rout = false
                routee = "triple to gap"
                steps();
                return;
            }
            // ctx.drawImage(doubletripleImg, 520, 325, 500, 300);
            // double triple
            else if (e.clientX >= 520 && e.clientX <= 1020 &&
            e.clientY >= 325 && e.clientY <= 625) {
                rout = false
                routee = "double triple"
                steps();
                return;
            }
            // ctx.drawImage(tripletripleImg, screen.width - 500 - 10, 325, 500, 300);
            // triple triple
            else if (e.clientX >= screen.width - 500 - 10 && e.clientX <= screen.width - 500 - 10 + 500 &&
            e.clientY >= 325 && e.clientY <= 625) {
                rout = false
                routee = "triple triple"
                steps();
                return;
            }
        }
        // housing route
        else if (bastion === "Housing") {
            // manhunt
            // ctx.drawImage(manhuntImg, 100, 325, 500, 300);
            if (e.clientX >= 100 && e.clientX <= 600 &&
            e.clientY >= 325 && e.clientY <= 625) {
                rout = false
                routee = "manhunt"
                steps();
                return;
            }
            // top down
            // ctx.drawImage(topdownImg, 900, 325, 500, 300);
            else if (e.clientX >= 900 && e.clientX <= 1400 &&
            e.clientY >= 325 && e.clientY <= 625) {
                rout = false
                routee = "top down"
                steps();
                return;
            }
        }
    }
}