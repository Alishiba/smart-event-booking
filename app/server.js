// app/server.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let events = [
  {id:1, title:'College Fest', seats:100},
  {id:2, title:'Workshop on DevOps', seats:50}
];

app.get('/', (req,res)=> res.send('Smart Event Booking API'));
app.get('/events', (req,res)=> res.json(events));
app.post('/book', (req,res)=>{
  const { eventId, seats } = req.body;
  const ev = events.find(e=>e.id===Number(eventId));
  if(!ev) return res.status(404).json({error:'Event not found'});
  if(ev.seats < seats) return res.status(400).json({error:'Not enough seats'});
  ev.seats -= seats;
  res.json({message:'Booked',event:ev});
});

app.listen(port, ()=> console.log(`Server listening on :${port}`));
