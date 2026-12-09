import express from 'express';
import Redis from 'ioredis';
const app= express();
app.use(express.json());

const redis= new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
function otpKey(phone)
{
    return `otp:${phone}`;
}
app.post('/otp',async(req,res)=>
{
    const {phone}= req.body;
    const otp= Math.floor(10000+Math.random()*90000).toString();
    await redis.set(otpKey(phone),otp,'EX',30);
    res.json(
        {
            message:'OTP sent',
            otp
        }
    );
});
app.post('/otp/verify',async(req,res)=>
{
    const {phone,otp}= req.body;
    const savedOtp= await redis.get(otpKey(phone));
    if(!savedOtp)
    {
        return res.json(400).json
        (
            {
                message:"Otp expired or not"
            }
        );
        
    }
    if(savedOtp!==otp)
    {
        return res.json(
            {
                message:"Invalid otp"

            }
        );
    }
    await redis.del(otpKey(phone));
    res.json(
        {
            message:"Otp verified Successfully"
        }
    )


});
app.get('/otp/:phone/ttl',async(req,res)=>

{
    const ttl= await redis.ttl(otpKey(req.params.phone));
    res.json(
        {
            ttl
        }
    );
    

})


