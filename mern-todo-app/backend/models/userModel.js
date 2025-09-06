import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    resetToken:{type:String,required:false},
})

// ✅ In short:
// userSchema → defines the structure of documents.
// userModel → is the actual interface (class) you use to interact with MongoDB (users collection).
// You use it for CRUD operations: save(), find(), update(), delete().

const userModel = mongoose.model("User", userSchema);
export default userModel;