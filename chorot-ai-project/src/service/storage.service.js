require('dotenv').config();
const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLICKEY,
  privateKey: process.env.IMAGEKIT_PRIVATEKEY,
  urlEndpoint: process.env.IMAGEKIT_ENDPOINT
});

async function uploadedFile(file, filename) {
  try {
    const response = await imagekit.upload({
      file: file,        
      fileName: filename,
      folder: "chorot-ai-project"  
    });
    return response;
  } catch (error) {
    console.error("ImageKit Upload Error:", error.message);
    throw error;
  }
}

module.exports = uploadedFile;
