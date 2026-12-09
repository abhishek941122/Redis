import {Worker} from 'bullmq';
import {connection} from './queue.js';
const worker= new Worker(
    
    'emails',
    async (job)=>{
        console.log("Processing email job",job.id,job.name,job.date);
        (await new Promise((resolve)=>setTimeout(resolve,5000)));
        console.log("Email job completed",job.id,job.name,job.date);
    },
    {connection}
)
worker.on('completed',(job)=>
{
    console.log("Job failed",job.id,job.name,job.date);
})