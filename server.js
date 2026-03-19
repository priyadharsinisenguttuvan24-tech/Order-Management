const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.static("public"));

// 🔹 MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "priya@123",   // <-- Put your MySQL password here
    database: "orderDB"
});

// Check connection
db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// Route to get order history using JOIN
app.get("/orders", (req, res) => {

    const query = `
    SELECT c.name, p.product_name, p.price, o.quantity,
           (p.price * o.quantity) AS total_amount,
           o.order_date
    FROM Orders o
    JOIN Customers c ON o.customer_id = c.customer_id
    JOIN Products p ON o.product_id = p.product_id
    ORDER BY o.order_date DESC
    `;

    db.query(query, (err, results) => {
        if (err) {
            res.send("Error fetching data");
        } else {
            res.json(results);
        }
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});