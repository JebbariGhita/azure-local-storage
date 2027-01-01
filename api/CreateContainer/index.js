const { BlobServiceClient } = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        const nom = req.query.name;

        if (!nom || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(nom) ||
            nom.length < 3 || nom.length > 63) {
            context.res = {
                status: 400,
                body: { erreur: 'Nom de conteneur invalide' }
            };
            return;
        }

        const client = BlobServiceClient.fromConnectionString(
            process.env.STORAGE_CONNECTION_STRING
        );

        const container = client.getContainerClient(nom);
        const resultat = await container.createIfNotExists();

        context.res = {
            status: resultat.succeeded ? 201 : 200,
            body: {
                message: resultat.succeeded
                    ? 'Conteneur créé avec succès'
                    : 'Conteneur déjà existant',
                conteneur: nom
            }
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
