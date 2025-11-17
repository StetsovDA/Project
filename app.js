const express = require("express");
const app = express();
const parser = express.json();


app.post("/registration", parser, function(request,response){
 const registrattion = request.body;
 console.log(registrattion);
 const responceText = `login: ${registrattion.log} password: ${registrattion.pas}`;
 response.send(responceText);
});

app.get ("/", function(request, response){
    response.sendFile(__dirname + "/index.html");
});

app.listen(3000);
//http://localhost:3000/