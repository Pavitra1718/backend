import mongoose from "mongoose";
const mongo_URL="mongodb+srv://Pavitra:1718@cluster0.ekq1ydv.mongodb.net/"

const mongoConnection =()=>{
    try {
        const connection=mongoose.connect(mongo_URL)
        console.log("Database Connected")
    } catch (error) {
        // console.log("error in db")
        console.log(error)
    }
}
export default mongoConnection;