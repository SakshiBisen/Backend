const express = require('express');

const app = express();
      
    app.use(express.json());
    
     

   app.get('/',(req, res)=>{
    res.send("home page");
   });

       let notes = []
       app.post('/notes',(req,res)=>{
        console.log(req.body);
        notes.push(req.body)
        res.json({
            message: "notes added"
        })
       })


            app.get('/notes',(req,res)=>{
                res.json(notes);
            })


    app.patch('/notes/:index', (req, res) => {
    const index = req.params.index;
    const { title, disc } = req.body;

    notes[index].title = title;
    notes[index].disc = disc;

    res.json({
        message: "update notes"
    });
});




    app.delete('/notes/:index', (req,res)=>{
        const index = req.params.index;
         delete notes[index];
         res.json({
            message: "notes delet"
         })
    })


app.listen(3000,(req,res)=>{
    console.log("server is runing on port 3000");
})