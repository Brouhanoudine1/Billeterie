export const verifyRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.account_role)) {
            return res.status(403).json({
                message: "Vous n'avez pas l'autorisation d'effectuer cette action."
            });
        }

        next();
    };
};