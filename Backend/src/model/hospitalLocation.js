import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
    location: {
        type: {
            type: String,
            enum: ['Point', "location.type' must be 'Point"], 
            
        },
        coordinates: {
            latitude: {
                type: Number,
            },
            longitude: {
                type: Number,
            }
        }
    },
    name: {
        type: String,
        trim: true
    },
    address: {
        latitude: {
            type: Number,
        },
        longitude: {
            type: Number,
        }
    },
    addressText: {
        type: String,
        trim: true
    },
    distance: {
        type: Number,
    },
    externalId: {
        type: String,
        unique: true
      },      
})

const locationModel = mongoose.model("HospitalLocation", locationSchema);

export default locationModel;