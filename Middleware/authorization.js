import jwt from "jsonwebtoken";

export const authorization = (req, res, next) => {
    let token = req.headers.token;
    console.log(token)
    if (!token) {
        return res.status(401).json({ message: "You must login first" });
    }

    jwt.verify(token, "labfour", async (err, decoded) => {
        if (decoded) {
            req.user = decoded;
            next();
        }
        else {
            return res.status(401).json({ message: "Not authorized" });
        }

    });


};
