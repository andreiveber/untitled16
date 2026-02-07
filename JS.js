const http = require('http');

const getResponseObject = () => ({
    message: 'Успешно!',
    status: 200
});

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(getResponseObject()));
});

server.listen(3001, 'localhost', () => {
    console.log('Сервер запущен: http://localhost:3001');
    console.log('Тестовый сервер готов к работе!');
});