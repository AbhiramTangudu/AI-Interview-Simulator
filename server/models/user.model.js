const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, 'Full name is required'],
            trim: true,
            minlength: 2,
            maxlength: 100
        },

        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: 8,
            select: false
        },

        profilePicture: {
            type: String,
            default: ''
        },

        provider: {
            type: String,
            enum: ['local', 'google'],
            default: 'local'
        },

        isVerified: {
            type: Boolean,
            default: false
        },

        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        },

        stats: {
            interviewsTaken: {
                type: Number,
                default: 0
            },

            averageScore: {
                type: Number,
                default: 0
            },

            resumesUploaded: {
                type: Number,
                default: 0
            }
        }
    },
    {
        timestamps: true
    }
);
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }

    this.password = await bcrypt.hash(this.password, 12);

    next();
});
userSchema.methods.comparePassword = async function (
    candidatePassword,
    userPassword
) {
    return await bcrypt.compare(candidatePassword, userPassword);
};
module.exports = mongoose.model('User', userSchema);