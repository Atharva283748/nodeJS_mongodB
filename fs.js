const fs = require("fs");

const data = "Hello Node.js"

fs.writeFile("./message.txt",data,(err)=>{
    if(err){
        console.log("Error while creating a file ", err);
    }else{
        console.log("File Created successfully");
    }
})

fs.readFile("./message.txt",(err,data)=>{
    if(err){
        console.log("Error while reading file ", err);
    }else {
        console.log(data.toString());
    }
})


const data2 = " & Express.js"
fs.appendFile("./message.txt",data2,(err)=>{
    if(err){
        console.log("Error while updating file ", err);
    }else{
        console.log("File Updated Successfully");
    }
})

fs.unlink("./message.txt",(err)=>{
    if(err){
        console.log("Error while deleting file ", err);
    }else{
        console.log("File Deleted Successfully");
    }
})