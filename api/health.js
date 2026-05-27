// api/health.js
export default function handler(request, response) {
  // Return a 200 OK status alongside a JSON response
  return response.status(200).json({
    status: "healthy",
    uptime: process.uptime(), // Simulates how long the system has been up
    timestamp: new Date().toISOString()
  });
}