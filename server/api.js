const mongoClient = require('mongodb').MongoClient;
const cors = require('cors');
const express = require('express');

const connectionString = "mongodb://127.0.0.1:27017";

const app = express();
app.use(cors());
app.use(express.urlencoded({extended:true}))
app.use(express.json());

//find user in database
app.get('/user/:userid',(req,res)=>{
  mongoClient.connect(connectionString).then(clientObj=>{
    var database = clientObj.db('todo');
    database.collection('user').findOne({user_id:req.params.userid}).then(user=>{
      res.send(user);
      res.end();
    })
  })
})

//user id register in DB
app.post('/register-user',(req,res)=>{
  var user = {
    user_id: req.body.user_id,
    usr_name: req.body.user_name,
    password: req.body.password,
    mobile: req.body.mobile
  }

  mongoClient.connect(connectionString).then(clintObj=>{
    var database = clintObj.db('todo');
    database.collection('user').insertOne(user).then(()=>{
      console.log(`User Registered`)
      res.end();
    }); 
  });
});

//find a user all appointments by userid
app.get('/appointments/:userid', (req, res)=>{
    mongoClient.connect(connectionString).then(clientObj=>{
         var database = clientObj.db("todo");
         database.collection('appointments').find({user_id:req.params.userid}).toArray().then(documents=>{  
          console.log(documents);
          res.send(documents);
          res.end();
         });
    });
});

//find user appointments by appointment id (For Edit)
app.get('/appointment/:id', (req, res)=>{
    mongoClient.connect(connectionString).then(clientObj=>{
         var database = clientObj.db("todo");
         database.collection('appointments').findOne({appointment_id:parseInt(req.params.id)}).then(document=>{
          console.log(document);  
          res.send(document);
          res.end();
         });
    });
});

// //Register a user in DB
// app.put('/add-appointment/:userid',(req,res)=>{

//   var id = parseInt(req.params.userid);

//   var appointment = {
//     appointment_id : parseInt(req.body.appointment_id),
//     title: req.body.title,
//     description: req.body.description,
//     date: new Date(req.body.date),
//     user_id: req.params.userid
//   }

//   mongoClient.connect(connectionString).then(clintObj=>{
//     var database = clintObj.db('todo');
//     database.collection('appointments').updateOne({appointment_id:id},{$set:appointment}).then(()=>{
//       alert(`Successfilly edited`)
//       res.end();
//     }); 
//   });
// });

//add add-appointment
app.post('/add-appointment/:userid', (req, res)=>{

    var appointment = {
        appointment_id : parseInt(req.body.appointment_id),
        title: req.body.title, 
        description: req.body.description, 
        date: new Date(req.body.date),
        user_id: req.params.userid
    };

    mongoClient.connect(connectionString).then(clientObj=>{
        var database = clientObj.db("todo");
        database.collection('appointments').insertOne(appointment).then(()=>{
              console.log('Appointment Added');
              res.end();
        });
   });
});

//edit appointment
app.put('/edit-appointment/:id', (req, res)=>{

  var id = parseInt(req.params.id);

  var appointment = {
    appointment_id : parseInt(req.body.appointment_id),
    title: req.body.title,
    description: req.body.description,
    date: new Date(req.body.date),
    // user_id: req.params.userid
  }

    mongoClient.connect(connectionString).then(clientObj=>{
        var database = clientObj.db("todo");
        database.collection('appointments').updateOne({appointment_id:id},{$set:appointment})
        .then(()=>{
            console.log('Appointment Updated');
            res.end();
        });
   });
});

//Delete Click
app.delete('/delete-appointment/:id', (req, res)=>{
    const id = parseInt(req.params.id);

    mongoClient.connect(connectionString).then(clientObj=>{
        var database = clientObj.db("todo");
        database.collection('appointments').deleteOne({appointment_id:id})
        .then(()=>{
            console.log('Appointment Deleted');
            res.end();
        });
   });
});

app.listen(5200);
console.log(`Server Started http://127.0.0.1:5200`);