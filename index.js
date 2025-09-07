const express = require('express')
const app = express()
const cors = require('cors')
const bodyParser = require('body-parser');
const db = require("./myDb.js");
require('dotenv').config()
app.use(bodyParser.urlencoded({extended: false}));

app.use(express.json());

app.use(cors())
app.use(express.static('public'))
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html')
});

db.name

app.use("/", (req,res,next) => {
	/*console.log(`${req.method} ${req.path}`);
	if (req.method == "POST"){
		console.log(req.body);
	}
	else{
		console.log(req.params.id);
	}*/
	next();
})

app.route("/api/users")
	.post((req,res) =>{
	let username = req.body.username;;
	db.createUser({username},(done)=> res.json({'username':done.username,'_id':done._id}));
	})
	.get((req,res) =>{
	db.selectUsers(done => res.json(done));
	})

app.post("/api/users/:_id/exercises", (req,res) => {
	let exercise = {"userid":req.params._id,"description":req.body.description,"duration":Number(req.body.duration),"date":req.body.date};
	if (!exercise.date) {exercise.date = new Date();
	}else exercise.date = new Date(req.body.date);
	let result;
	db.findUserById(exercise.userid, (done)=>{
	result = done.username;
	//console.log(result);
		db.createExcercise(exercise, (done)=>{
        	//console.log(done);
        	res.json({'username':result,'_id':done.userid,'description':done.description,'duration':done.duration,'date':done.date.toDateString()});
        	});
	});
	/*db.createExcercise(exercise, (done)=>{
	 console.log(done)
	 console.log(result)})*/
		//db.findUserById(req.params._id, (done)=>console.log(result.userid,done,result)))
	//res.json(result);
	//db.findUserById("68b998d2e1552c7f6fa001c5", (done) =>res.json(done));

})
app.get("/api/users/:id/logs", (req,res)=>{
	console.log("entre");
	db.selectLogs(req.params.id,req.query, (done)=>{
		res.json(done);
	});
});





const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port)
})
