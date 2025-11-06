const mongoose = require('mongoose')

const AdminDataSchema = new mongoose.Schema({
  name: String,
  email:String,
  password:String
})

const AdminDataModel = mongoose.model("admins",AdminDataSchema)
module.exports = AdminDataModel