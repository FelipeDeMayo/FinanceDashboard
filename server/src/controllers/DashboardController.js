import * as DashboardModel from '../models/DashboardModel.js';

export const getSummary = async (req, res) => {
    try {
        const { user_id } = req.params;
        const { month, year } = req.query;
        const summary = await DashboardModel.getBalance(user_id, month, year);
        res.json(summary);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getExpensesPieChart = async (req, res) => {
    try {
        const { user_id } = req.params;
        const { month, year } = req.query;
        const chartData = await DashboardModel.getExpensesByCategory(user_id, month, year);
        res.json(chartData);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};