import express from 'express';
import { STATUS_CODES } from "node:http";

import db from '../config/db.js';

const router = express.Router();

// Middleware to validate Content-Type for POST/PUT/PATCH
const validateContentType = (req, res, next) => {
  if (['POST', 'PUT', 'PATCH'].includes(req.method) && !req.is('application/json')) {
    return res.status(415).json({ error: 'Content-Type must be application/json' });
  }
  next();
};

router.use(validateContentType);

// Input validation helper
const validateBicycleData = (data, isPartial = false) => {
  const errors = [];

  if (!isPartial && !data.color) {
    errors.push('color is required');
  }

  if (data.color !== undefined && (typeof data.color !== 'string' || data.color.trim() === '')) {
    errors.push('color must be a non-empty string');
  }

  return errors;
};

/* GET bicycle listing. */
router.get('/', async function (req, res, next) {
  try {
    const { limit = 5, offset = 0, color } = req.query;

    let query = "SELECT * FROM bicycles";
    const params = [];
    const conditions = [];

    if (color) {
      conditions.push("color = ?");
      params.push(color);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    query += " LIMIT ? OFFSET ?";
    params.push(parseInt(limit), parseInt(offset));

    const result = db.prepare(query).all(...params);

    // Add HATEOAS links
    const bicycles = result.map(bicycle => ({
      ...bicycle,
      _links: {
        self: { href: `/bicycles/${bicycle.id}` },
        collection: { href: '/bicycles' }
      }
    }));

    res.json({
      data: bicycles,
      _links: {
        self: { href: `/bicycles?limit=${limit}&offset=${offset}` }
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async function (req, res, next) {
  const id = req.params.id;

  try {
    const result = db.prepare("SELECT * FROM bicycles WHERE id = ?").get(id);
    if (!result) {
      let error = new Error(STATUS_CODES[404]);
      error.status = 404;
      throw error;
    }

    // Add HATEOAS links
    const bicycle = {
      ...result,
      _links: {
        self: { href: `/bicycles/${result.id}` },
        collection: { href: '/bicycles' }
      }
    };

    res.json(bicycle);
  } catch (error) {
    next(error);
  }
});
export default router
