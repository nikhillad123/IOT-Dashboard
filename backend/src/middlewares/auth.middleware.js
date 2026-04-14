import jwt from "jsonwebtoken"; // Used to verify JWT tokens, verify() checks signature + expiry

async function authMiddleware(req, res, next) {
    try {
        // we check both cookies and headers to support both browser-based authentication using cookies and API-based authentication using Bearer tokens.
        let token = req.cookies.token; // Get token from cookies(browser apps)

        if (!token && req.headers.authorization?.startsWith("Bearer")) {  // Headers (mobile / APIs / Postman)
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: token missing"
            });
        }

        // this verifies token signature and expiry and returns payload.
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