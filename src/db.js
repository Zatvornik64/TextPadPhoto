import * as SQLite from 'expo-sqlite';

let dbPromise;

const getDb = () => {
    if (!dbPromise) {
        dbPromise = SQLite.openDatabaseAsync('textpadphoto.db');
    }
    return dbPromise;
};

export class DB {
    static async init () {
        const db = await getDb();
        await db.execAsync(
            'CREATE TABLE IF NOT EXISTS textpadphoto (id INTEGER PRIMARY KEY NOT NULL, img TEXT, title TEXT, text TEXT, booked INTEGER )'
        );
    };

    static async getItems () {
        const db = await getDb();
        return db.getAllAsync('SELECT * FROM textpadphoto');
    }

    static async createItems ({ img, title, text, booked }) {
        const db = await getDb();
        const result = await db.runAsync(
            'INSERT INTO textpadphoto (img, title, text, booked) VALUES ( ?, ?, ?, ? )',
            [ img, title, text, booked ]
        );
        return result.lastInsertRowId;
    }

    static async updateItems ({ id, img, title, text, booked }) {
        const db = await getDb();
        await db.runAsync(
            'UPDATE textpadphoto SET img = ?, title = ?, text = ?, booked=? WHERE id = ?',
            [ img, title, text, booked, id ]
        );
    }

    static async removeItems ( id ) {
        const db = await getDb();
        await db.runAsync(
            'DELETE FROM textpadphoto WHERE id = ?',
            [ id ]
        );
    }
}
