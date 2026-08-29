import express from "express";
import { startWorker } from ".";

const app = express();

app.get('/health', (_req, res) => {
    res.send('Healthy');
})

async function main() {
    startWorker();
    app.listen(process.env.PORT, () => console.log(`Engine started at port : ${process.env.PORT}`));
}

main();