const express = require('express');
const router = express.Router();
const { postUser, getUser, putUser, deleteUser, loginUser } = require('../Controller/user');

router.post('/post', postUser);
router.get('/get', getUser);
router.get('/get/:id', getUser);
router.put('/put/:id', putUser);
router.delete('/delete/:id', deleteUser);
router.post('/login', loginUser);

module.exports = router;