import express from 'express';

export const ping = () => {
    const app = express();
    const port = process.env.PORT || 3000;

    app.get('/', (_req, res) => {
        res.status(200).send('alive!');
    });

    app.listen(port, () => {
        console.log(`ping server listening on port ${port}`);
    });
}