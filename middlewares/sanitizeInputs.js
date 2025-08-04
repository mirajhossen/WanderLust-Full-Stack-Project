module.exports = (req, res, next) => {
  // Trim req.params
  for (let key in req.params) {
    if (typeof req.params[key] === "string") {
      req.params[key] = req.params[key].trim();
    }
  }

  // Trim req.query
  for (let key in req.query) {
    if (typeof req.query[key] === "string") {
      req.query[key] = req.query[key].trim();
    }
  }

  // Trim req.body
  for (let key in req.body) {
    if (typeof req.body[key] === "string") {
      req.body[key] = req.body[key].trim();
    }
  }

  next();
};
