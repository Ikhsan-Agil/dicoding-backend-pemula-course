// TODO: tampilkan teks pada notes.txt pada console.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fileReadCallback = (error, data) => {
    if(error) {
        console.log("Can't read file!");
        return;
    }

    console.log(data);
};

const filePath = path.join(__dirname, 'notes.txt');
fs.readFile(filePath, 'UTF-8', fileReadCallback);

// Notes:
// if you find the path problem, use the fileURLToPath and path __dirname to get the correct path of the file. 