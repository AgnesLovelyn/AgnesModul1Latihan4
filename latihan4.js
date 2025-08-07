const express = require("express"); // memanggil library express js
const bodyParser = require("body-parser"); // memanggil library body-parser
const cors = require("cors"); // memanggil library cors
const app = express(); //implementasi express

// penggunaan body-parser untuk ekstrak data request berformat JSON
app.use(bodyParser.json())

// penggunaan body-parser untuk ekstrak data request dari body
app.use(bodyParser.urlencoded({ extended: true }))

// penggunaan cors agar end point dapat diakses oleh cross platform
app.use(cors())

app.post("/bmi", (req,res) => {
    const tinggi = parseFloat(req.body.tinggi)
    const berat = parseFloat(req.body.berat)
    const bmi = berat / (tinggi * tinggi)

    let status = ""

    if (bmi < 18.5){
        status = "kekurangan berat badan"
    }else if (bmi >= 18.5 && bmi <= 24.9){
        status = "normal (ideal)"
    }else if (bmi >= 25 && bmi <= 29.9){
        status = "kelebihan berat badan"
    }else {
        status = "kegemukan (obesitas)"
    }

    res.json({
        tinggi,
        berat,
        bmi: bmi.toFixed(1),
        status
    })
    })


// menjalankan server pada port 8000
app.listen(2910, () => {
  console.log("Server run on port 2910");
})