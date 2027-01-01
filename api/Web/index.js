const fs = require('fs');
const path = require('path');

module.exports = async function (context, req) {
    const fichier = path.join(
        __dirname, '../../frontend/index.html'
    );

    context.res = {
        status: 200,
        headers: {
            'Content-Type': 'text/html; charset=utf-8'
        },
        body: fs.readFileSync(fichier, 'utf8')
    };
};
