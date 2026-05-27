// api/status.js
export default function handler(request, response) {
  // Simulating live homelab network conditions
  const simulatedServices = {
    gateway: "Online",
    piHole: "Online",
    homeAssistant: "Online",
    mediaServer: "Offline (Maintenance)",
    storageNAS: "Online"
  };

  return response.status(200).json({
    system: "Homelab Cluster v1",
    services: simulatedServices,
    lastChecked: new Date().toLocaleTimeString()
  });
}