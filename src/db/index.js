
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            process.env.MONGODB_URI,
            {
                serverSelectionTimeoutMS: 10000
            }
        );

        console.log(
            `MongoDB Connected: ${connectionInstance.connection.host}`
        );

    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);

        if (error.reason?.servers) {
            error.reason.servers.forEach((server, address) => {
                console.log("Server:", address);
                console.log("Server Error:", server.error?.message);
            });
        }

        process.exit(1);
    }
};

export default connectDB;
