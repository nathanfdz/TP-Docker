import fetch from "node-fetch";

const URL = process.env.API_URL || "http://localhost:5000";
const REQUESTS = 5000; 
const CONCURRENCY = 50;

let completed = 0;
let startTime = Date.now();
git commit -m "test"
async function worker() {
  while (true) {
    const id = completed++;
    if (id >= REQUESTS) return;

    try {
      await fetch(`${URL}/`);
    } catch (err) {
      console.error("Request failed", err.message);
    }
  }
}
 
async function run() {

  console.log(`Benchmark started`);
  console.log(`Target: ${URL}`);
  console.log(`Requests: ${REQUESTS}`);
  console.log(`Concurrency: ${CONCURRENCY}`);

  const workers = [];
  for (let i = 0; i < CONCURRENCY; i++) {
    workers.push(worker());
  }

  await Promise.all(workers);

  const duration = (Date.now() - startTime) / 1000;
  console.log(`Done in ${duration}s`);
  console.log(`Avg: ${(REQUESTS / duration).toFixed(2)} req/s`);
}

run();
