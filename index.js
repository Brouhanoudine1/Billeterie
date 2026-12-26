import app from './app.js';
import pool from './config/database.js';

const demarrerServeur = async () => {
    try {
        await pool.connect();

        console.log('Connexion à la base de données réussie !')
        app.listen(process.env.PORT, () => {
            console.log("Serveur démarre")
        })
    } catch (error) {
        console.error("Une erreur est survenue :", error.message);
        process.exit(1)
    }


};
demarrerServeur();