//localhost:8000/users/
const express = require('express');
const userControllers = require('../Controllers/userController');
const router = express.Router();

router.route('/').get(async(req, res) => {
   try {
   const result = await userControllers.getAllUsers();   
           res.json(result);
       } catch (err) {
           res.status(500).json({ error: err.message });
});

router.route('/:id').get(async(req, res) => {
   try {
    const result = await userControllers.getUserById(req.params.id);
           res.json(result);
       } catch (err) {
           res.status(500).json({ error: err.message });
      });

router.route('/').post(async(req, res) => {
   try {
    const obj = req.body;
    const result = await userControllers.addUser(obj);
           res.json(result);
       } catch (err) {
           res.status(500).json({ error: err.message });
      });

router.route('/:id').put(async(req, res) => {
   try {
    const obj = req.body;
    const result = await userControllers.updateUser(obj, req.params.id);
    res.json(result);
       } catch (err) {
           res.status(500).json({ error: err.message });
});

router.route('/:id').delete(async (req, res) => {
   try {
      const result = await userControllers.deleteUser(req.params.id);
      res.json(result);
      } catch (err) {
       res.status(500).json({ error: err.message });
      }
 });

module.exports = router;
