export const projects = [
  {
    id: 1,
    title: "Bus Tracking & Management System",
    description: "A full-stack real-time logistics platform designed for precision fleet management and route optimization. Built to handle concurrency and live data streams with sub-second latency.",
    type: "featured",
    category: "Featured Logistics Solution",
    icon: "navigation",
    tags: ["Node.js", "Socket.io", "PostgreSQL", "React"],
    features: [
      "Real-time GPS tracking",
      "Automated route optimization",
      "Driver performance analytics",
      "Instant delay notifications"
    ],
    links: {
      demo: "https://bus-tracking-management-system.vercel.app",
      source: "https://github.com/Rishabh821/Bus_Tracking__Management_System.git"
    }
  },
  {
    id: 2,
    title: "Amazon Ecosystem Clone",
    description: "Architecting a high-fidelity retail experience with complex state flows, secure payment gateways, and real-time inventory management.",
    type: "standard",
    category: "E-Commerce Architecture",
    icon: "shopping_bag",
    tags: ["React", "Firebase", "Stripe API"],
    accentColor: "secondary",
    links: {
      source: "https://amazon-clone-react-pi.vercel.app"
    }
  },
  {
    id: 3,
    title: "Dynamic Atmospheric Node",
    description: "Predictive data visualization tool leveraging hyper-local RESTful weather streams for precision atmospheric monitoring and reporting.",
    type: "standard",
    category: "Data Visualization",
    icon: "cloud_sync",
    tags: ["JavaScript", "REST API", "D3.js"],
    accentColor: "tertiary",
    links: {
      source: "#"
    }
  }
];
