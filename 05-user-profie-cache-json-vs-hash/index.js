import express from 'express';
import Redis from 'ioredis';

const app= express();
app.use(express.json());

const redis= new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/user/:id/json",async(req,res)=>
{
    await redis.set(`user:${req.params.id}:json`,JSON.stringify(req.body));
    res.json(
        {
            savedAs:"json"
        }
    );


});
app.get("/user/:id/json",async(req,res)=>
{
    const raw = await redis.get(`user:${req.params.id}:json`);
    res.json(
        {
            user:raw ? JSON.parse(row):null

        }
    );
      


});
app.post("/user/:id/hash",async(req,res)=>
{
    await redis.hset(`user:${req.params.id}:hash`,req.body);
    res.json(
        {
            savedAs:"hash"
        }
    );
      


});

app.post("/user/:id/hash",async(req,res)=>
{
   const user=  await redis.hgetall(`user:${req.params.id}:hash`);
    res.json(
        {
            user
        }
    );
      


});
app.listen(3000,()=>
{
    console.log("server is running on port http://localhost:3000");
})
// set- store single variable
// hash- store object
// hgetall- like getting entire object
//hget- get single field from hash
//hdel- delete single field from hash
//hexists- check if field exists in hash