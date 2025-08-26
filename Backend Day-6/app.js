const express = require("express");
const connectToDB = require('./src/db/db'); 
const noteModel = require('./src/models/note.model')

connectToDB(); 

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send("Schame & model");
}); 


app.post('/notes',  async(req, res) => {
    const { title, disc } = req.body;
    console.log(title, disc);

    await noteModel.create({
        title,disc
     })
     res.json({
          message: "notes create successfully "
     })
});




app.get('/notes', async (req, res) => {
    try {
        const notes = await noteModel.find();
        res.json({
            message: "Notes fetched successfully",
            notes
        });
    } catch (err) {
        res.status(500).json({
            error: "Failed to fetch notes",
            details: err.message
        });
    }
});


app.delete('/notes/:id', async (req, res) => {
    const noteId = req.params.id;
        await noteModel.findOneAndDelete({ _id: noteId });

        res.json({
            message: "Note deleted successfully"
        });
    });

app.patch('/notes/:id', async (req, res) => {
  const noteId = req.params.id;
  const { title, disc } = req.body;

  try {
    const updatedNote = await noteModel.findByIdAndUpdate(
      noteId,
      { title, disc },
      { new: true } // returns updated document
    );

    res.json({
      message: "Note updated successfully",
      data: updatedNote
    });
  } catch (err) {
    res.status(500).json({
      error: "Failed to update note",
      details: err.message
    });
  }
});


app.listen(3000, () => {
  console.log("its running");
});
