const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

//get request to render the form
app.get('/', function (req, res) {
    res.render("index", { num1: '', num2: '', message: '' });
});

//post request to handle operations and show result
app.post('/calculate', function (req, res) {
    let num1 = parseFloat(req.body.num1);
    let num2 = parseFloat(req.body.num2);
    let operation = req.body.operation;
    let message = "";

    // validating inputs and performing calculation based on operation
    if (isNaN(num1) || isNaN(num2)) {
        message = "Please enter a valid number";
    } else {
        if (operation === "add") {
            message = `Addition Result: ${num1 + num2}`;
        }
        else if (operation === "subtract") {
            message = `Subtract Result: ${num1 - num2}`;
        }
        else if (operation === "multiply") {
            message = `Multiplication Result: ${num1 * num2}`;
        }
        else if (operation === "divide") {
            if (num2 === 0) {
                message = "Cannot divide by zero";
            } else {
                message = `Division Result: ${num1 / num2}`;
            }
        }
    }
    res.render("index", { num1, num2, message });
});

app.listen(PORT, () => {
    console.log(`Lab 5 server running on http://localhost:${PORT}`);
});