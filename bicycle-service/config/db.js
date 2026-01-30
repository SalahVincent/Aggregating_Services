import {DatabaseSync} from 'node:sqlite'

const database = new DatabaseSync(':memory:')

database.exec(`
    CREATE TABLE bicycles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    color TEXT NOT NULL
  ) STRICT
`)

database.exec(`
    INSERT INTO bicycles (color) VALUES
    ('Yellow'),
    ('Red'),
    ('Orange'),
    ('Green'),
    ('Blue'),
    ('Indigo')
`)

export default database