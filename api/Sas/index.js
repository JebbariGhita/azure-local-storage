const {
    BlobServiceClient,
    BlobSASPermissions
} = require('@azure/storage-blob');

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
            req.query.container ||
            process.env.BLOB_CONTAINER_NAME || 'uploads'
        );

        const blob = container.getBlockBlobClient(filename);

        if (!(await blob.exists())) {
            context.res = {
                status: 404,
                body: { erreur: 'Fichier introuvable' }
            };
            return;
        }

        const expiration = new Date(Date.now() + 15 * 60 * 1000);

        const url = await blob.generateSasUrl({
            permissions: BlobSASPermissions.parse('r'),
            expiresOn: expiration
        });

        context.res = {
            status: 200,
            body: {
                fichier: filename,
                lien: url.replace(new URL(url).origin, process.env.SAS_PUBLIC_ORIGIN || new URL(url).origin),
                expiration: expiration.toISOString(),
                permission: 'Lecture seule'
            }
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
