import http from 'http';

const PORT = 3000;

const rotas ={
  "/" : "Página inicial",
  "/livros" : "Listagem de livros",
  "/autores" : "Listagem de autores"
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end( rotas[req.url] || "Página não encontrada");
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});