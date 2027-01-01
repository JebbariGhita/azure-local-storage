const { BlobServiceClient } = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        const client = BlobServiceClient.fromConnectionString(
            process.env.STORAGE_CONNECTION_STRING
        );

        const container = client.getContainerClient(
            req.query.container || process.env.BLOB_CONTAINER_NAME || 'uploads'
        );

        await container.createIfNotExists();

        const fichiers = [];

        for await (const blob of container.listBlobsFlat()) {
            fichiers.push({
                nom: blob.name,
                taille: blob.properties.contentLength
            });
        }

        context.res = {
            status: 200,
            body: {
                fichiers: fichiers,
                total: fichiers.length
            }
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
