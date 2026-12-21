const User = require('../Models/userModel');
const bcrypt = require('bcryptjs');

  const getAllUsers = async () => {
    try {
      const uses = await User.find().select('-password');
      return uses
    }
  catch(err) { throw err; }
  };
  
  const getUserById = ( id ) => {
    return User.findById(id);
  };
  const addUser = async (obj) => {
         const hashed = await bcrypt.hash(obj.password, 10);
         const us = new User({ ...obj, password: hashed });
         await us.save();
         const { password, ...safe } = us.toObject();
         return safe;
  };
  const updateUser = async (obj) => {
    try{
      await User.findByIdAndUpdate(obj._id.toJSON('new ObjectId'), obj);
      return "Updated!"
    }
    catch(err){
    throw err
;
    }
  };
  
  const deleteUser = async (id) => {
    await User.findByIdAndDelete(id);
      return 'Deleted!';
  }  
  
  module.exports = {
    getAllUsers,
    getUserById,
    addUser,
    updateUser,
    deleteUser,
  };
