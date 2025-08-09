//Query to create 'companies' query if it doesn't exist

//TO-DO: CHOSE DATA YOU WANT THE TABLE TO HAVE
export const createMicrophonesQuery = `
    CREATE TABLE IF NOT EXISTS microphones ( 
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        name TEXT,
        company_id INTEGER,
        year INTEGER,
        input INTEGER,
        d_range_db INTEGER,
        voltage INTEGER,
        frequency_range TEXT,
        impedance INTEGER,
        CONSTRAINT id_unique UNIQUE (id)
    );
`;

//Query to get all microphones
export const getMicrophonesQuery = `
    SELECT * FROM microphones;
`;

//Query to get a specific microphone
export const getMicrophoneQuery = `
    SELECT * FROM microphones WHERE id = ?;
`;

//Query to create a microphone entry
export const postMicrophoneQuery = `
  INSERT INTO microphones (
      name, company_id, year, input, d_range_db, voltage, frequency_range, impedance
    ) VALUES (?,?,?,?,?,?,?,?);
`;

//Query to update a microphone entry
export const putMicrophoneQuery = `
    UPDATE microphones
    SET name = ?, company_id = ?, year = ?, input = ?, d_range_db = ?, voltage = ?, frequency_range = ?, impedance =?
    WHERE id = ?
`;

//Query to delete a microphone entry
export const deleteMicrophoneQuery = `
    DELETE FROM microphones
    WHERE id = ?
`;

//A query to entirely drop (remove) the microphones tables
export const dropMicrophones = `
    DROP TABLE microphones
`;