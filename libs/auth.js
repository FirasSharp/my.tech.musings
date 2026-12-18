// function to execute authentication
const sessions = {}; // js objects are hash tables, O(1) for look up for multiple sessions, the session key is a base64 encoded string of new Date()

const authn = async function (req, res, next) {
  const { username, password } = req.body;
  if (!username || !password) {
    res.status(400).json({
      message: "username and password field can not be empty",
    });
    return;
  }
  if (
    username !== process.env["ADMIN_USERNAME"] ||
    password !== process.env["ADMIN_PASSWORD"]
  ) {
    res.status(401).json({
      message: "wrong username or password!",
    });
    return;
  }
  let authKey = btoa(new Date())
  sessions[authKey] = true 
  res.status(200).json({
    authKey: authKey,
    message: "Logged in successfully!",
  });
};

// function to check if user is authenticated
const authz = function (req, res, next) {
  const authKey = req.header("AuthKey")
  if(!authKey || !sessions[authKey]) {
    res.status(403).json({
      "message": "No action can be taken for this resource without authorization."
    })
    return
  }
  next();
};

module.exports = {
  authn,
  authz,
};
