import mongoose from 'mongoose';
import { app } from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';

async function start() {
  try {
    await connectDB(env.mongoUri);
  } catch (err) {
    console.error('❌ MongoDB ga ulanib boʻlmadi:', err.message);
    process.exit(1);
  }

  const server = app.listen(env.port, () => {
    console.log(`🚀 Server ishga tushdi: http://localhost:${env.port} (${env.nodeEnv})`);
  });

  const shutdown = (signal) => {
    console.log(`\n${signal} qabul qilindi. Server toʻxtatilmoqda...`);
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start();
