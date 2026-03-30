//!  task 1 :  return hello using  console 

// console.log("hello this  is  backend ");
const jwt=require('jsonwebtoken')
const { v4: uuidv4 } = require('uuid');
const bcrypt=require('bcrypt')
const express = require("express");
const mysql = require("mysql2");


const app =  express();
app.use(express.json());
const   db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Boitenge12!",
    database: "l5_sod_musha_2026",
    port:3306
});

db.connect((err)=>{
    if(err){
        console.log("error connecting to database : ", err);
    }else{
        console.log("connected to database successfully");
    }
});

//...........................

app.post("/api/users/register",
    async (req, res)=>{
       
 const {email, password}=req.body ;
 
  if (!email || !password)
    return res.status(400).json({ message: "Email and password are required" });

  try {
    
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).json({ error: "Database error", details: err });
      if (result.length > 0) return res.status(409).json({ message: "User already exists" });
// npm i bcrypt
      const hashedPassword = await bcrypt.hash(password, 12);
//npm i uuid
      const userId = uuidv4();

      const createUserQuery = "INSERT INTO users (user_id, email, password) VALUES (?, ?, ?)";
      db.query(createUserQuery, [userId, email, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ error: "Database error", details: err });

        res.status(201).json({ message: "User registered successfully", userId });
        console.log("New user created:", email);
      });
    });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err });
  }
});


//login

app.post("/api/users/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({
      message: "email and password are required"
    });

  const existQuery = "SELECT * FROM users WHERE email=?";

  db.query(existQuery, [email], (err, result) => {
    if (err) return res.status(500).json({ error: "database error" });

    if (result.length === 0)
      return res.status(400).json({ message: "invalid credentials" });

    const user = result[0]; 

    bcrypt.compare(password, user.password).then((passwordMatch) => {

      if (!passwordMatch)
        return res.status(400).json({ message: "invalid credentials" });
//npm i json webtoken
      const token = jwt.sign(
        { user_id: user.user_id, email: user.email },
        "jwt_secret",
        { expiresIn: "3h" }
      );

      res.status(200).json({
        message: "login successful",
        token
      });

    }).catch((err) => {
      res.status(500).json({ error: "bcrypt error", details: err });
    });
  });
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
app.post("/api/classes", (req, res) => {
  const { class_name } = req.body;

  if (!class_name) {
    return res.status(400).json({ message: "class_name is required" });
  }

  const sql = "INSERT INTO classes (class_name) VALUES (?)";

  db.query(sql, [class_name], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database error", details: err });
    }

    res.status(201).json({
      message: "Class created",
      classId: result.insertId
    });

    console.log("New class created:", class_name);
  });
});
app.put('/classes/:id', (req, res) => {
  const id = req.params.id;
  const { class_name } = req.body; 

  const sql = "UPDATE classes SET class_name = ? WHERE class_id = ?";

  db.query(sql, [class_name, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Class updated' });
  });
});

app.delete("/api/classes/:id",(req, res)=>{
    const id=req.params.id;
    const sql="DELETE FROM classes WHERE class_id=?"
    db.query(sql,[id],(err,result)=>{
        if(err) return res.status.json(500).json(err);
        res.status(200).json({message:'class is successfully deleted'})
    })
})



//!task:  make  api to  fetch all courses  on databse p
//! 10 minutes  / 5  marks
app.listen(3000, ()=>{
    console.log("our server  is running  on port : 3000....");
    
})

//assignment on 30/3/2026
//create teachers table with(uuid,name, age, email and password), where  teachers can do signup and he can be able to recieve his token when he logged in
// 20Marks 