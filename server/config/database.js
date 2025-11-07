import mongoose from "mongoose"

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI

    if (!mongoURI) {
      throw new Error("MONGODB_URI environment variable is not defined")
    }

    console.log("[DB] Attempting to connect to MongoDB...")

    const connection = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })

    console.log(`
╔════════════════════════════════════════╗
║   MongoDB Connected Successfully       ║
║   Host: ${connection.connection.host}
║   Database: ${connection.connection.name}
║   Status: Connected
╚════════════════════════════════════════╝
    `)

    return connection
  } catch (error) {
    console.error(`
╔════════════════════════════════════════╗
║   MongoDB Connection Error             ║
║   ${error.message}
╚════════════════════════════════════════╝
    `)
    
    process.exit(1)
  }
}

export default connectDB
