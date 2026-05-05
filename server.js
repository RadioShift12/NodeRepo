const http = require('http');

const PORT = 3000;

const requestHandler = (req, res) => {
    try {
        // Log incoming requests
        console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);

        // PART 4: Invalid Route Handling
        if (req.url !== '/') {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found: This route does not exist.');
            return;
        }

        // PART 2: Success Response
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Welcome to your first Node.js Server!');

    } catch (error) {
        // PART 2: Basic Error Handling
        console.error('Handler Error:', error);
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
    }
};

const server = http.createServer(requestHandler);

// PART 4: Request Timeout Handling (10 seconds)
server.setTimeout(10000, (socket) => {
    console.error('Request timed out');
    socket.end('HTTP/1.1 408 Request Timeout\r\n\r\n');
});

// PART 4: Server Startup Error Handling
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Error: Port ${PORT} is already in use.`);
    } else {
        console.error('Server encountered an error:', err.message);
    }
});

// Start Server
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});