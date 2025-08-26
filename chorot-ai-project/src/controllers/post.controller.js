const postModel = require("../modules/post.model");
const generateContent = require("../service/ai.server");
const uploadedFile = require("../service/storage.service");
const { v4: uudiv4} = require('uuid');

async function createPostController(req, res) {
    try {
        const file = req.file;
        console.log("File received:", file);

        if (!file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const base64Image = Buffer.from(file.buffer).toString('base64');

        // Pass only to AI service, don't return it
        const caption = await generateContent(base64Image);
        const result = await uploadedFile(file.buffer,`${uudiv4()}`)
        console.log("Generated caption:", caption);


    const post = await postModel.create({
        caption: caption,
        image: result.url,
        user: req.user._id
    })

        res.status(200).json({ 
            message: "post processed successfully", 
          post
        });

    } catch (error) {
        console.error("Error in createPostController:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

module.exports = {
    createPostController,
};
