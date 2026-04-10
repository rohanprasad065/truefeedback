import mongoose, { Document, Schema } from 'mongoose';

export interface Message extends Document {
    content: string;
    createdAt: Date;
     
}

const MessageSchema: Schema <Message> = new Schema({
    content: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        required: true,
    },
});

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiry: Date;
    isAcceptingMessages: boolean;
    isVerified: boolean;
    messages: Message[];
     
}
const UserSchema: Schema <User> = new Schema({
    username: {
        type: String,
        required: [true, 'Please provide a username'],
        unique: true,
    
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email address',
        ],
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlength: [6, 'Password must be at least 6 characters long'],
    },
    verifyCode: {
        type: String,
    },
    verifyCodeExpiry: {
        type: Date,
    },
    isVerified: {
        type: Boolean,
        default: false,
    }, 
    isAcceptingMessages: {
        type: Boolean,
        default: true,
    },
    messages: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Message',
    }],
})

const UserModel = (mongoose.models.User as mongoose.Model<User>)  || mongoose.model<User>('User', UserSchema);
const MessageModel = (mongoose.models.Message as mongoose.Model<Message>)  || mongoose.model<Message>('Message', MessageSchema);

export default UserModel;