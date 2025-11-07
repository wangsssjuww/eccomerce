const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve frontend

// GET semua produk
app.get("/api/produk", (req, res) => {
  db.query("SELECT * FROM produk", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// POST tambah produk
app.post("/api/produk", (req, res) => {
  const { nama, harga, deskripsi } = req.body;
  db.query(
    "INSERT INTO produk (nama,harga,deskripsi) VALUES (?,?,?)",
    [nama, harga, deskripsi],
    err => {
      if (err) throw err;
      res.json({ message: "Produk ditambahkan!" });
    }
  );
});

// PUT edit produk
app.put("/api/produk/:id", (req, res) => {
  const { nama, harga, deskripsi } = req.body;
  const { id } = req.params;

  db.query(
    "UPDATE produk SET nama=?, harga=?, deskripsi=? WHERE id=?",
    [nama, harga, deskripsi, id],
    err => {
      if (err) throw err;
      res.json({ message: "Produk diperbarui!" });
    }
  );
});

// DELETE hapus produk
app.delete("/api/produk/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM produk WHERE id=?", [id], err => {
    if (err) throw err;
    res.json({ message: "Produk dihapus!" });
  });
});

app.listen(3000, () => console.log("Server berjalan di port 3000"));
