const mongoose = require('mongoose')

const UserDataSchema = new mongoose.Schema({
  name: String,
  email:String,
  password:String
})

const UserDataModel = mongoose.model("users",UserDataSchema)
module.exports = UserDataModel