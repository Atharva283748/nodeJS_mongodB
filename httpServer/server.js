const http = require("http");

const server = http.createServer((req,res)=>{
    switch (req.url) {
        case "/":
            res.end("home")
            break;
        case "/about":
            res.end("about page")
            break;
        case "/contact":
            res.end("contact page")
            break;
    
        default:
            res.end("404 Not Found")
            break;
    }
})

server.listen(3000,()=>{
    console.log("server is running");
})