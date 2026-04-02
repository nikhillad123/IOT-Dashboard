import jwt from "jsonwebtoken";

async function authMiddleware(req, res, next) {
    try {
        let token = req.cookies.token;

        if (!token && req.headers.authorization?.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: token missing"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized: invalid token"
        });
    }
};

export { authMiddleware };