/**
 * TODO:
 * Buatlah program untuk membaca teks input.txt dan menuliskannya ulang pada berkas output.txt
 * menggunakan teknik readable stream dan writable stream.
 */

import fs from "fs";

const readableStream = fs.createReadStream("input.txt", { highWaterMark: 15 });

const writableStream = fs.createWriteStream("output.txt");

readableStream.on("readable", () => {
    try{
        //process.stdout.write(`${readableStream.read()}\n`);
        for(let chunk = readableStream.read(); chunk !== null; chunk = readableStream.read()) {
            writableStream.write(`${chunk}\n`);
        }
    } catch (error) {
        console.log(error);
    }
});