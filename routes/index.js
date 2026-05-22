const productRouter = require('./product.route.js');
const userRouter = require('./user.route.js');
const authRouter = require('./auth.route.js');
const couponRouter = require('./coupon.route.js');
const cartRouter = require('./cart.route.js');
const orderRouter = require('./order.route.js');
exports.mountRouter = (app) => {
  app.use('/api/v1/products', productRouter);
  app.use('/api/v1/users', userRouter);
  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/coupons', couponRouter);
  app.use('/api/v1/carts', cartRouter);
  app.use('/api/v1/orders', orderRouter);
};
