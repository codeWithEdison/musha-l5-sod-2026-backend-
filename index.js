//!  task 1 :  return hello using  console 

// console.log("hello this  is  backend ");
const express = require("express");
const mysql = require("mysql2");

const app =  express();

const   db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "l5_sod_musha_2026",
    port:3307
});

db.connect((err)=>{
    if(err){
        console.log("error connecting to database : ", err);
    }else{
        console.log("connected to database successfully");
    }
});


//  welcome  route 

//! api (http method , url/ callback function (req, res)(logic))


// ? api  to  return   welcome  message  

app.get("/", (req, res)=>{
    res.send("welcome to  our backend  server");
})

//! api to get  all classes in databse 

app.get("/api/classes", (req, res)=>{
    let  sql  =  "select   * from classes";
    db.query(sql,(err, result)=>{
        if(err){
            res.status(500).json({error: `error fetching 
                classes from database`});
    } else{
res.status(200).json(result);
        }
    })
})

//!task:  make  api to  fetch all courses  on databse 
//! 10 minutes  / 5  marks
app.listen(3000, ()=>{
    console.log("our server  is running  on port : 3000....");
    
})




