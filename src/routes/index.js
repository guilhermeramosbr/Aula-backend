import express from 'express';
import livrosRoutes from './livrosRoutes.js';

const router = (app) => {
  app.route('/').get((req, res) => {
    res.status(200).send('Curso de node.js');
  });

  app.use(express.json());
  app.use(livrosRoutes);
};

export default router;