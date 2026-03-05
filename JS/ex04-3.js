function proceder0(){
    let val0 = document.getElementById("nota0").value;

    // Gracies UI de missions del EU4 per acostumbrar-me a la tortura cognitiva que és interpretar condicionals sobre condicionals

    if (val0 < 0) {
        document.getElementById("output0").innerHTML = "Nota no valida: no es poden introduir notes negatives";
    } else {
        if (val0 < 5) {
            document.getElementById("output0").innerHTML = "F (suspès)";
        } else {
            if (val0 < 6) {
                document.getElementById("output0").innerHTML = "D (suficient)";
            } else {
                if (val0 < 7) {
                    document.getElementById("output0").innerHTML = "C (bé)";
                } else {
                    if (val0 < 9) {
                        document.getElementById("output0").innerHTML = "B (notable)";
                    } else {
                        if (val0 <= 10) {
                            document.getElementById("output0").innerHTML = "A (excel·lent)";
                        } else {
                            document.getElementById("output0").innerHTML = "Nota no valida: no es poden introduir notes superiors a 10";
                        }
                    }
                }
            }
        }
    }

    // if (0 < val0 < 5) {
    //     document.getElementById("output0").innerHTML = "F (suspès)";
    // } else if (5 <= val0 < 6) {
    //     document.getElementById("output0").innerHTML = "D (suficient)";
    // } else if (6 <= val0 < 7) {
    //     document.getElementById("output0").innerHTML = "C (bé)";
    // } else if (7 <= val0 < 9) {
    //     document.getElementById("output0").innerHTML = "B (notable)";
    // } else if (9 <= val0 <= 10) {
    //     document.getElementById("output0").innerHTML = "A (excel·lent)";
    // }
}