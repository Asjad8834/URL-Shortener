import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({

  originalUrl:{
    type: String,
    required: [true, "Original url is required"],
    trim: true
  },

  shortCode:{
    type: String,
    required: [true, "Short code is required"],
    unique: true,
    trim: true
  },

  clickCount:{
    type: Number,
    min: 0,
    default: 0
  },

  lastVisitedAt:{
    type: Date,
    default: null
  }

}, {timestamps: true});


const urlModel = mongoose.model("Url", urlSchema);


export default urlModel;