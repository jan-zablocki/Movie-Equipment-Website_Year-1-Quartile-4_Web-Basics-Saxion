// Import database from sqlite
import Database from "better-sqlite3";

// Create a new DB file
export let db;
try {
    db = new Database('db/data.sqlite');
} catch (e) {
    console.error('Error while initializing db!', e);
    throw e;
}
