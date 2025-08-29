/*
Middleware to check the authorization for a token and compares it to the expected
value in our .env

If token is valide, the request continues, if not resonds with a 401 unauthorzied*/

export const staticAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.split(" ")[1];

  if (token !== process.env.API_TOKEN) {
    console.log("❌ Token rejected");
    return res.status(401).json({ message: "Unauthorized" });
  }

  console.log("✅ Token authorized");
  next();
};
