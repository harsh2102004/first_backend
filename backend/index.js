import express from 'express'
const app=express();

const jokes = [
  {
    id: 1,
    title: 'Keyboard Joke',
    content: 'Why did the computer show up late to work? It had a hard drive!'
  },
  {
    id: 2,
    title: 'JavaScript Joke',
    content: 'Why do JavaScript developers wear glasses? Because they can\'t C#!'
  },
  {
    id: 3,
    title: 'Bug Joke',
    content: 'A software developer\'s life: 10% coding, 90% wondering why the bug still exists after a fix.'
  },
  {
    id: 4,
    title: 'CSS Joke',
    content: 'Why was the CSS developer so good at archery? Because they always hit the target!'
  },
  {
    id: 5,
    title: 'Server Joke',
    content: 'Why did the server stay home? It had too many requests!'
  }
];

app.get('/api/jokes',(req,res)=>{
    res.send(jokes)
    
})
const port=process.env.port || 3000;
app.listen(port,()=>{

    console.log("listening at ${port}")
})