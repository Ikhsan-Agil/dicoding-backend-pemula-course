import http from 'node:http';
import url from 'node:url';

const menus = ['Nasi Goreng', 'Mie Goreng', 'Mie Rebus', 'Teh Tawar', 'Es Teh'];
const MISSING = 3;

const server = http.createServer((req, res) => {
  let id = pathname.match(/^\/(\d+)$/);

  if (!id) {
    res.statusCode = 400;
    return void res.end();
  }

  id = Number(id[1]);

  if (id === MISSING) {
    res.statusCode = 404;
    return void res.end();
  }
});