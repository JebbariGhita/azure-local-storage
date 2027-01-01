const { BlobServiceClient } = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        let filename = req.query.filename;
        let contenu = req.bufferBody || (Buffer.isBuffer(req.body) ? req.body : Buffer.from(req.rawBody || ""));
        let type = req.headers['content-type'] || 'application/octet-stream';

        if (type.startsWith('multipart/form-data')) {
            const formulaire = await new Response(contenu, {
                headers: { 'Content-Type': type }
            }).formData();

            const fichier = formulaire.get('file');

            if (!fichier || typeof fichier.arrayBuffer !== 'function') {
                context.res = {
                    status: 400,
                    body: { erreur: 'Aucun fichier fourni' }
                };
                return;
            }

            filename = fichier.name;
            contenu = Buffer.from(await fichier.arrayBuffer());
            type = fichier.type || 'application/octet-stream';
        }

        if (!filename || !contenu) {
            context.res = {
                status: 400,
                body: { erreur: 'Nom ou fichier manquant' }
            };
            return;
        }

        const client = BlobServiceClient.fromConnectionString(
            process.env.STORAGE_CONNECTION_STRING
        );

        const container = client.getContainerClient(
            req.query.container || process.env.BLOB_CONTAINER_NAME || 'uploads'
        );

        await container.createIfNotExists();

        const blob = container.getBlockBlobClient(filename);

        await blob.uploadData(contenu, {
            blobHTTPHeaders: { blobContentType: type }
        });

        context.res = {
            status: 201,
            body: {
                message: 'Fichier envoyé avec succès',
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
