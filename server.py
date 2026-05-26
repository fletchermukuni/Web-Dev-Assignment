import http.server
import socketserver
import os

PORT = 8888

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # If accessing the root, serve index.html by default
        if self.path == '/' or self.path == '':
            self.path = '/index.html'
        return super().do_GET()

if __name__ == '__main__':
    # Print helpful instructions in the terminal
    print("=" * 60)
    print("                   LEMU Poultry Farm")
    print("                Python Local Web Server")
    print("=" * 60)
    print(f"Running locally at: http://localhost:{PORT}")
    print(f" - To view LEMU Poultry Farm: http://localhost:{PORT}/index.html")
    print("=" * 60)
    print("Press Ctrl+C to shut down the server.")
    
    # Enable re-using the port to prevent address already in use errors
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server. Goodbye!")
