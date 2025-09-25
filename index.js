import express from 'express';
const app = express();// initialize the app

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
   res.json({
       message: 'Hello From Container!',
       service : 'hello-node',
       pod : process.env.POD_NAME || 'unknown',
       timestamp : Date.now()
   })
});
// liveness Probe
app.get('/healthz', (req,res) => {
    res.status(200).send('Ok');
})
// Readiness Probe
app.get('/readyz', (req,res)=>{
    res.status(200).send('Ready');
})


app.listen(port, () => {
    console.log(`Server started on port ${port}`);
})