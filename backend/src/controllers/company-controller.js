// File: controllers/company-controller.js
import {db} from "../database/init-database.js";
import * as query from "../database/company-queries.js";

// Create the table (if it doesn't exist yet)
db.prepare(query.createCompaniesQuery).run();

export function getAllCompanies(req,res){
    const companies = db.prepare(query.getCompaniesQuery).all();
    res
        .status(200)
        .json(companies);
}

export function getCompanyById(req, res){
    const id = parseInt(req.params.id);
    const camera = db.prepare(query.getCompanyQuery).get(id);

    if(camera){
        res
            .status(200)
            .json(camera);
    }else {
        res
            .status(404)
            .json({error: "Company not found"});
    }
}

export function createCompany(req, res){
    const newCompany = req.body;
    const name = newCompany.name;
    const legalName = newCompany.legalName;
    const address = newCompany.address;
    const year = newCompany.year;
    db.prepare(query.postCompanyQuery).run(name, legalName, address, year);

    res
        .status(201)
        .json({message: 'Company added', created: newCompany})
}

export function updateCompany(req,res){
    const id = parseInt(req.params.id);
    const updatedCompany = req.body;

    const company = db.prepare(query.getCompanyQuery).get(id)

    if(company){
        const name = updatedCompany.name || company.name;
        const legalName = updatedCompany.legalName || company.legalName;
        const address = updatedCompany.address || company.address;
        const year = updatedCompany.year || company.year;

        db.prepare(query.putCompanyQuery).run(name, legalName, address, year, id)

        res
            .status(200)
            .json({message: "Company updated", updated: updatedCompany})
    } else {
        res
            .status(404)
            .json({error: "Company not found"})
    }
}

export function deleteCompany(req,res){
    const id = parseInt(req.params.id);
    const comIndex = db.prepare(query.getCompanyQuery).get(id);

    if (comIndex !== undefined) {
        db.prepare(query.deleteCompanyQuery).run(id)

        res
            .status(200)
            .json({ message: 'Company deleted', deleted: comIndex});
        console.log("Company " + comIndex.name + " deleted");
    } else {
        res
            .status(404)
            .json({ error: 'Company not found'});
    }
}

export function resetTable(req,res){
    db.prepare(query.dropCompanies).run();
    db.prepare(query.createCompaniesQuery).run();
    db.prepare(query.postCompanyQuery).run("Sony","Sony Group Corporation","1-7-1 Konan Minato-ku, Tokyo, 108-0075 Japan",1946);
    db.prepare(query.postCompanyQuery).run("Panasonic", "Panasonic Holdings Corporation", "1006, Kadoma, Kadoma City, Osaka 571-8501, Japan",1918);
    db.prepare(query.postCompanyQuery).run("Blackmagic", "Blackmagic Design Ltd", "9 Gateway Court, Port Melbourne VIC 3207, Australia", 2001);
    db.prepare(query.postCompanyQuery).run("Canon", "Canon Inc.", "30-2, Shimomaruko 3-chome, Ohta-ku, Tokyo 146-8501, Japan", 1937);
    db.prepare(query.postCompanyQuery).run("Red", "Red Digital Cinema Camera Company", "94 Icon, Foothill Ranch, California, 92610, United States", 2005);
    res
        .status(200)
        .json({message: "Done"});
}