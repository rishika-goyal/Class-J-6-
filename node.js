const fs=require("fs");
fs.unlink("example.txt", function(e){
  if (e) console.log("aya mera error")
    console.log("File created and data written");

});