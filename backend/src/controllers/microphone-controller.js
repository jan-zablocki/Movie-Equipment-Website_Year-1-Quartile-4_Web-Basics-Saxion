// File: controllers/microphone-controller.js
import {db} from "../database/init-database.js";
import * as query from "../database/microphone-queries.js"

// Cteate the table (if it doesn't exist yet)
db.prepare(query.createMicrophonesQuery).run();

export function getAllMicrophones(req,res){
    const microphones = db.prepare(query.getMicrophonesQuery).all();
    res
        .status(200)
        .json(microphones);
}

export function getMicrophoneById(req,res){
    const id = parseInt(req.params.id);
    const microphone = db.prepare(query.getMicrophoneQuery).get(id);

    if (microphone) {
        res
            .status(200)
            .json(microphone);

    } else {
        res
            .status(404)
            .json({ error: "Microphone not found" });
    }
}

export function createMicrophone(req, res){
    const newMicrophone = req.body;
    const name = newMicrophone.name;
    const company_id = newMicrophone.company_id;
    const year = newMicrophone.year;
    const input = newMicrophone.input;
    const d_range_db = newMicrophone.d_range_db;
    const voltage = newMicrophone.voltage;
    const frequency_range = newMicrophone.frequency_range;
    const impedance = newMicrophone.impedance;
    db.prepare(query.postMicrophoneQuery).run(name, company_id,year,input,d_range_db,voltage,frequency_range,impedance);
    
    res
        .status(201)
        .json({message: "Microphone added", created: newMicrophone});

}

export function updateMicrophone(req,res){
    const id = parseInt(req.params.id);
    const updatedMicrophone = req.body;

    const microphone = db.prepare(query.getMicrophoneQuery).get(id);

    if (microphone) {
        const name = updatedMicrophone.name || microphone.name;
        const company_id = updatedMicrophone.company_id || microphone.company_id;
        const year = updatedMicrophone.year || microphone.year;
        const input = updatedMicrophone.input || microphone.input;
        const d_range_db = updatedMicrophone.d_range_db || microphone.d_range_db;
        const voltage = updatedMicrophone.voltage || microphone.voltage;
        const frequency_range = updatedMicrophone.frequency_range || microphone.frequency_range;
        const impedance = updatedMicrophone.impedance || microphone.impedance;

        db.prepare(query.putMicrophoneQuery).run(name, company_id, year, input, d_range_db, voltage, frequency_range, impedance, id);

        res
            .status(200)
            .json({ message: 'Microphone updated', updated: microphone});
    } else {
        res
            .status(404)
            .json({ error: 'Microphone not found'});
    }
}

export function removeMicrophone(req,res){
    const id = parseInt(req.params.id);
    const micIndex = db.prepare(query.getMicrophoneQuery).get(id);

    if (micIndex !== undefined) {
        db.prepare(query.deleteMicrophoneQuery).run(id);

        res
            .status(200)
            .json({ message: 'Microphone deleted', deleted: micIndex});
    } else {
        res
            .status(404)
            .json({ error: 'Microphone not found'});
    }
}

export function resetTable(req,res){
    db.prepare(query.dropMicrophones).run();
    db.prepare(query.createMicrophonesQuery).run();
    db.prepare(query.postMicrophoneQuery).run("NP 1", 2, 1998, "xlr", 108, 48,"16-22000Khz", 4);
    db.prepare(query.postMicrophoneQuery).run("Podcaster", 3, 2017, "usb", 122, 12,"20-22000Khz", 6);
    db.prepare(query.postMicrophoneQuery).run("LS-M120", 1, 2021, "proprietary", 86, 6,"22-20000 Khz", 8);
    res
        .status(200)
        .json({message: "Done"});
}