const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profile: {
        bio: { type: String, default: "" },
        profilePicture: { 
            type: String, 
            default: 'uploads/default-avatar.png' // Agar user pic nahi dalta toh default image path
        }
    },
    role: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Role', // Role model se link karne ke liye
        required: true
    }
}, { timestamps: true });

// Sahi tarike se model ko export karna (Taki 'User.findOne is not a function' error na aaye)
const User = mongoose.model('User', UserSchema);
module.exports = User;