// The home page as one system. Each section is a node; the camera visits them in this order.
export const stations = [
  { id: "top", node: "Client", request: "GET /tapas-manna" },
  { id: "services", node: "API Gateway", request: "GET /services" },
  { id: "work", node: "Microservices", request: "GET /projects" },
  { id: "skills", node: "Tech Stack", request: "GET /skills" },
  { id: "about", node: "Database", request: "SELECT * FROM experience" },
  { id: "process", node: "CI/CD Pipeline", request: "RUN discover → build → launch" },
  { id: "contact", node: "Response", request: "200 OK · let's talk" },
];
