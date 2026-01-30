import {DatabaseSync} from 'node:sqlite'

const database = new DatabaseSync(':memory:')

database.exec(`
    CREATE TABLE brands (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
  ) STRICT
`)

database.exec(`
    INSERT INTO brands (name) VALUES
    ('Gazelle'),
    ('Batavus'),
    ('Azor'),
    ('Cortina'),
    ('Giant'),
    ('Sparta)
`)

export default database