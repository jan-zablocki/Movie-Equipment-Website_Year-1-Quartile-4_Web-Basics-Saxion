//Query to create 'companies' query if it doesn't exist
export const createCompaniesQuery = `
    CREATE TABLE IF NOT EXISTS companies ( 
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        name TEXT,
        legalName TEXT,
        address TEXT,
        year INTEGER,
        CONSTRAINT id_unique UNIQUE (id)
    );
`;

//Query to get all companies
export const getCompaniesQuery = `
    SELECT * FROM companies;
`;

//Query to get a specific company
export const getCompanyQuery = `
    SELECT * FROM companies WHERE id = ?;
`;

//Query to create a company entry
export const postCompanyQuery = `
  INSERT INTO companies (
        name, legalName, address, year
    ) VALUES (?,?,?,?);
`;

//Query to update a company entry
export const putCompanyQuery = `
    UPDATE companies
    SET name = ?, legalName = ?, address = ?, year = ?
    WHERE id = ?
`;

//Query to delete a company entry
export const deleteCompanyQuery = `
    DELETE FROM companies
    WHERE id = ?
`;

//A query to entirely drop (remove) the companies tables
export const dropCompanies = `
    DROP TABLE companies
`;