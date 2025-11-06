// Import the 'http' module
const http = require('http');

// Our array of users
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

const info = [
  { 'course': 'backend development'},
  { 'module': 'Day 3 - Structure & Config' },
  { 'status': 'Active'}
];
// Create the server using the 'http.createServer()' method
const server = http.createServer((req, res) => {
  // Check the HTTP request method of the incoming request
  if (req.method === 'GET') {
    // For GET requests
    if (req.url === '/users') {
      // Set the response header to indicate JSON content
      res.writeHead(200, { 'Content-Type': 'application/json' });
      // Convert the 'users' array to JSON and send it as the response
      res.end(JSON.stringify(users));
    }
    if (req.url === '/api/info') {
      // Set the response header to indicate JSON content
      res.writeHead(200, { 'Content-Type': 'application/json' });
      // Convert the 'users' array to JSON and send it as the response
      res.end(JSON.stringify(info));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Endpoint not found.');
    }
  }
});

// Start the server and listen on port 3000
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
