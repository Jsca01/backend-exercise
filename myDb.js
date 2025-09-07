require('dotenv').config();
const db = require('mongoose');

db.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

let user;
let ex;

const userSchema = new db.Schema({
	username: {type: String},
	/*_id: {
		type: db.Schema.Types.ObjectId,
    		index: true,
    		required: true,
    		auto: true,
  	}*/
});
user = db.model('user',userSchema);

const exerciseSchema = new db.Schema({
	userid: {type: db.Schema.Types.ObjectId, ref: user},
	description: {type:String},
	duration: {type:Number},
	date: {type:Date}
});
ex = db.model('exercise',exerciseSchema);

const createUser = (name, done) => {
	user.create(name, (err,data)=>{
		if(err) return console.log(err);
		done(data);
	})
};

const findUserById = (id,done) => {
	user.findById(id,(err,data)=>{
		if(err) return console.log(err);
		//console.log("soy id: ",id,data)
		done(data);
	})
};

const selectUsers = (done) => {
	user.find({}).select("username _id").exec((err,data)=>{
		if(err) return console.log(err);
		done(data);
	});
};

const createExcercise = (exercise, done) => {
	ex.create(exercise, (err,data) =>{
		if(err) return console.log(err);
		done(data);
	})
};

const selectLogs = (id,reqQuery,done) => {
	console.log(reqQuery);
	let query = {'_id':id,'username':'','count':'','log':[]};
	user.findById(id,(err,data)=>{
		if(err) return console.log(err);
		query.username = data.username;

		if(!reqQuery.limit){
			console.log("no tengo limite");
			peticion = ex.find({'userid':id}, '-_id description duration date ');
		}else{
			console.log("tengo limite",reqQuery.limit);
			peticion = ex.find({'userid':id}, '-_id description duration date ').limit(Number(reqQuery.limit));
		};
		peticion.exec( (err,data) => {

		//ex.find({'userid':id}, '-_id description duration date ', (err,data) => {

		if(!(reqQuery.from || reqQuery.to)){
			//console.log(data);
			for (x in data){
				query.log.push({"description":data[x].description,"duration":data[x].duration,"date":data[x].date.toDateString()});
				//console.log(query);
				};
		}else{
			reqQuery.from = new Date(reqQuery.from);
			reqQuery.to = new Date(reqQuery.to);
			for (x in data){
			if(data[x].date>=(reqQuery.from) || data[x].date<=(reqQuery.to)){
				query.log.push({"description":data[x].description,"duration":data[x].duration,"date":data[x].date.toDateString()});
			}}; //cerrando for
		}; //cerrando if else
		query.count = query.log.length;
		return done(query);
		}); //cerrando ex.find

	}); //cerrando user.find
};

exports.createUser = createUser;
exports.findUserById = findUserById;
exports.selectUsers = selectUsers;
exports.createExcercise = createExcercise;
exports.selectLogs = selectLogs;
