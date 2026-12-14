import mongoose from 'mongoose';

export async function connectDB(uri) {
  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
  console.log(`✅ MongoDB ulandi: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}
