const mongoose =
require('mongoose');

//User ka Design (Schema)
const UserSchema = new
mongoose.Schema({
    name: {
        type: String,
        required: true
    }
});

// Is design ko export kar rahe hain taaki dusri files use kar sakein
module.exports =
mongoose.model('User', UserSchema);
