const mongoose = require('mongoose');


const  connectDB = async () => {
     try {
        await mongoose.connect(process.env.MONGOOSE_URL);
        console.log("MongoDB conncted successfully")

     }catch(err) {
        console.log("MongoDB connection faild:", err);
        process.exit
     }
}

module.exports = connectDB;