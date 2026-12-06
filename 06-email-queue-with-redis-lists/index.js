



const QUEUE_KEY= 'queue:emails';
app.post('/emails',async(req,res)=>
{
    const job={
        to:req.body.to,
        subject:req.body.subject || "No subject",
        body:req.body.body || "No body",
        createdAt:new Date().toISOString()
    }
    await redis.lpush(QUEUE_KEY,JSON.stringify(job));
    res.json(
        {
            queued:true,
            job
            
        }
    );



});
app.get('/emails/prcess-one',async(req,res)=>
{
    const rawJob= await redis.rpop(QUEUE_KEY);
    if(!rawJob)
    {
        return res.json(
            {
                message:"No job in the queue"
            }
        );
    }
    const job= JSON.parse(rawJob);
    res.json(
        {
            message:"Email Sent",
            job
        }
    );
    



});
app.listen(3000,()=>
{
    console.log("server is running on port http://localhost:3000");
})