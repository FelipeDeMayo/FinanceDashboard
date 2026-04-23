import express from 'express';
import * as UserController from '../controllers/UserController.js';
import * as CategoryController from '../controllers/CategoryController.js';
import * as TransactionController from '../controllers/TransactionController.js';
import * as DashboardController from '../controllers/DashboardController.js';

const router = express.Router();

router.post('/users', UserController.createUser);

router.post('/categories', CategoryController.createCategory);
router.get('/categories/:user_id', CategoryController.getCategories);
router.put('/categories/:id', CategoryController.updateCategory);
router.delete('/categories/:id', CategoryController.deleteCategory);

router.post('/transactions', TransactionController.createTransaction);
router.delete('/transactions/:id', TransactionController.deleteTransaction);
router.get('/transactions/:user_id', TransactionController.getHistory); 
router.put('/transactions/:id', TransactionController.updateTransaction);

router.get('/dashboard/summary/:user_id', DashboardController.getSummary);
router.get('/dashboard/expenses/:user_id', DashboardController.getExpensesPieChart);

export default router;