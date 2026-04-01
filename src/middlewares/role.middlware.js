function roleMiddleware(allowedRoles) {
    return (req, res, next) => {

        if (!allowedRoles || allowedRoles.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No roles provided to roleMiddleware"
            });
        }

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: user not authenticated"
            });
        }

        const role = req.user.role;

        const isAllowed = allowedRoles.includes(role);

        if (!isAllowed) {
            return res.status(403).json({
                success: false,
                message: "Authorization failed"
            });
        }

        next();
    };
}

export { roleMiddleware };