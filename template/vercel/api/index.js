// This file is the entry point for Vercel's serverless functions.
import app from '../server.js';

// Vercel will call this function for every request.
export default async function handler(req, res) {
  console.log('logging', req.url)
  return app(req, res);
} 