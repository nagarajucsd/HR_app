import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

// In test/dev environments without a running MongoDB, we can fall back to an
// in-memory MongoDB instance by setting MONGODB_URI=memory (or leaving empty).
let memoryServerInstance = null;

const connectDB = async () => {
  try {
    const shouldUseMemory = !process.env.MONGODB_URI || process.env.MONGODB_URI === 'memory';

    if (shouldUseMemory) {
      memoryServerInstance = await MongoMemoryServer.create();
      const memoryUri = memoryServerInstance.getUri();
      const conn = await mongoose.connect(memoryUri);
      console.log(`MongoDB (memory) Connected: ${conn.connection.host}`);
    } else {
      const conn = await mongoose.connect(process.env.MONGODB_URI);
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    }

    // Gracefully shut down the memory server (if used)
    const cleanup = async () => {
      try {
        await mongoose.connection.close();
      } catch {}
      if (memoryServerInstance) {
        try { await memoryServerInstance.stop(); } catch {}
      }
    };
    process.once('SIGINT', cleanup);
    process.once('SIGTERM', cleanup);
    process.once('exit', cleanup);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
