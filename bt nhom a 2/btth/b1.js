let hang = [];

let dangChay = false;

function taoToast(loai) {

    let text = "";

    if(loai == "success") {
        text = "Thanh cong";
    }
    if(loai == "error") {
        text = "Co loi";
    }
    if(loai == "info") {
        text = "Thong tin";
    }
    if(loai == "warning") {
        text = "Canh bao";
    }

    hang.push([loai, text]);

    if(dangChay == false) {
        hien();
    }
}

function hien() {

    if(hang.length == 0) {
        dangChay = false;
        return;
    }

    dangChay = true;

    let t = hang[0];
    let loai = t[0];
    let text = t[1];

    let div = document.createElement("div");
    div.className = "toast " + loai;

    div.innerText = text;

    document.getElementById("hop_toast").appendChild(div);

    setTimeout(function() {
        div.classList.add("hien");
    }, 100);

    setTimeout(function() {
        div.classList.remove("hien");
        div.classList.add("an");
    }, 3000);

    setTimeout(function() {
        div.remove();
        hang.shift();
        hien();
    }, 3500);
}