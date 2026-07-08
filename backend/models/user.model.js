const  mongoose = require("mongoose");
 const bcrypt = require("bcryptjs");
 const jwt = require("jsonwebtoken"); 
 const userSchema = new mongoose.Schema({   

     username: {

            type: String,
            requried: true,
            minlength:[3, 'username be must be at least 3 characters long' ],

        },
      
      email: {
         type: String,
         required: true,
         unique: true,
         minlength: [5, 'Email mus be at least 5 characters long'],
       
         
        },

        password: {
             type: String,
             required: true,
             select: false,

        },
      token: {
       type: String,
     },


 })


 userSchema.methods.generateAuthToken = async function (){
   const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET_KEY, { expiresIn: '24h' })
        this.token = token;
        await this.save();    
        return token;
    
    };

    userSchema.methods.comparePassword = async function (password) {
       return await bcrypt.compare(password, this.password);
    };

    userSchema.statics.hashPassword = async function (password) {
       return await bcrypt.hash(password, 10);
    };

    const userModel = mongoose.model("User", userSchema);

    module.exports = userModel;