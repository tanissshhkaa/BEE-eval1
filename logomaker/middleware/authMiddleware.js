// This function will be our "guard"
const requireAuth = (req, res, next) => {
  if (req.session.user) {
    // If a user is stored in the session, they are logged in.
    // Let them proceed to the next function in the chain (the route handler).
    next();
  } else {
    // If there is no user in the session, they are not logged in.
    // Redirect them to the login page.
    res.redirect('/login');
  }
};

module.exports = { requireAuth };