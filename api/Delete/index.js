const { BlobServiceClient } = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        const filename = req.query.filename;

        if (!filename) {
            context.res = {
                status: 400,
                body: { erreur: 'Nom du fichier manquant' }
            };
            return;
        }

        const client = BlobServiceClient.fromConnectionString(
            process.env.STORAGE_CONNECTION_STRING
        );

        const container = client.getContainerClient(
            req.query.container || process.env.BLOB_CONTAINER_NAME || 'uploads'
        );

        const blob = container.getBlockBlobClient(filename);

        const resultat = await blob.deleteIfExists();

        if (!resultat.succeeded) {
            context.res = {
                status: 404,
                body: { erreur: 'Fichier introuvable' }
            };
            return;
        }

        context.res = {
            status: 200,
            body: {
                message: 'Fichier supprimé avec succès',
                fichier: filename
            }
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
