var express = require("express");
var app = express();

app.use(express.static('public'));

app.get("/",function(req,res){
    res.render("portfolio.ejs")
})
app.listen(3000);