const mongoose = require('mongoose'); 
const urlSchema = new mongoose.Schema({ 
originalUrl: String, 
shortId: String, 
clickCount: { type: Number, default: 0 }, 
expiryDate: Date 
}); 
module.exports = mongoose.model("URL", urlSchema);