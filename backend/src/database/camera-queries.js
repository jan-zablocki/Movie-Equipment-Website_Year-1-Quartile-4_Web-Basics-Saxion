//Query to create 'companies' query if it doesn't exist

//TO-DO: CHOSE DATA YOU WANT THE TABLE TO HAVE
export const createCamerasQuery = `
    CREATE TABLE IF NOT EXISTS cameras ( 
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        name TEXT,
        company_id INTEGER,
        year INTEGER,
        iso_range TEXT,
        all_res TEXT,
        all_fps TEXT,
        aperture_range TEXT,
        all_bitrates TEXT,
        CONSTRAINT id_unique UNIQUE (id)
    );
`;

//Query to get all cameras
export const getCamerasQuery = `
    SELECT * FROM cameras;
`;

//Query to get a specific camera
export const getCameraQuery = `
    SELECT * FROM cameras WHERE id = ?;
`;

//Query to create a camera entry
export const postCameraQuery = `
  INSERT INTO cameras (
      name, company_id, year, iso_range, all_res, all_fps, aperture_range, all_bitrates
    ) VALUES (?,?,?,?,?,?,?,?);
`;

//Query to update a camera entry
export const putCameraQuery = `
    UPDATE cameras
    SET name = ?, company_id = ?, year = ?, iso_range = ?, all_res = ?, all_fps = ?, aperture_range = ?, all_bitrates =?
    WHERE id = ?
`;

//Query to delete a camera entry
export const deleteCameraQuery = `
    DELETE FROM cameras
    WHERE id = ?
`;

//A query to entirely drop (remove) the cameras tables
export const dropCameras = `
    DROP TABLE cameras
`;
