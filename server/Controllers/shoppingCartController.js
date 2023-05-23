// // const ShoppingCart = require('./models/shoppingCartModel');

//   const getAllPoduct = async () => {
//     try {
//       const product = await ShoppingCart.find();
//       return product
//     }
//     catch(err) {
//       return err
//     }
//   };
  
//   const getProductById = ( id ) => {
//     return ShoppingCart.findById(id);
//   };
   
//   const addShoppingCart = async (obj) => {
//     try {
//       const shoppingCart = new ShoppingCart(obj);
//       const savedShoppingCart = await shoppingCart.save();
//       return savedShoppingCart._id;
//     } catch (err) {
//       return err;
//     }
//   };
//   // const addShoppingCart = async (obj) => {
//   //   try{
//   //     const shoppingCart = new ShoppingCart(obj);
//   //     await (shoppingCart.save())
//   //     return shoppingCart;
//   //   }
//   //   catch(err){
//   //     return err;
//   //   }
//   // };
  
//   const updateshoppingCart = async (obj) => {
//     console.log("obj", obj)
//     try{
//       await ShoppingCart.findByIdAndUpdate(obj._id.toJSON('new ObjectId'), obj);
//       return "Updated!"
//     }
//     catch(err){
//       return err;
//     }
//   };
  
//   const deleteshoppingCart = async (id) => {
//     await ShoppingCart.findByIdAndDelete(id);
//       return 'Deleted!';
//   }  
  
//   module.exports = {
//     getAllPoduct,
//     getProductById,
//     addShoppingCart,
//     updateshoppingCart,
//     deleteshoppingCart,
//   };