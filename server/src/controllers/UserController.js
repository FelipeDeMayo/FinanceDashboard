import * as UserModel from '../models/UserModel.js';

export const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const user = await UserModel.create(name, email);
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};