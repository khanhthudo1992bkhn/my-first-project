function tinhToan() {

    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);

    document.getElementById("cong").innerHTML =
        a + " + " + b + " = " + (a + b);

    document.getElementById("tru").innerHTML =
        a + " - " + b + " = " + (a - b);

    document.getElementById("nhan").innerHTML =
        a + " * " + b + " = " + (a * b);

    document.getElementById("chia").innerHTML =
        a + " / " + b + " = " + (a / b);
    }