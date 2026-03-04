import mongoose from "mongoose";


export class MongoConnection {

    static async connect(mongoUrl: string, dbName: string) {

        try {
            
            await mongoose.connect(mongoUrl, {
                dbName,
            });

            console.log("Connected to MongoDB");
        } catch (error) {
            console.error("Error connecting to MongoDB:", error);
            throw error;            
        }
    }

};