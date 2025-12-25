const mongoose = require('mongoose')

const rolesSchema = new mongoose.Schema(
    {
        role_name: { type: String, required: true, unique: true },
        status: { type: Number, required: true, enum: [0, 1], default: 1 },
        is_active: { type: Boolean, default: true },
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now },
        created_by: { type: String }
    },

);

const roleModel = mongoose.model('Roles', rolesSchema);

module.exports = roleModel;


