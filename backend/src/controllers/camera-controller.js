// File: controllers/camera-controller.js
import {db} from "../database/init-database.js";
import * as query from "../database/camera-queries.js";

// Create the table (if it doesn't exist yet)
db.prepare(query.createCamerasQuery).run();

export function getAllCameras(req, res){
    const cameras = db.prepare(query.getCamerasQuery).all();
    res
        .status(200)
        .json(cameras);
}

export function getCameraById(req,res){
    const id = parseInt(req.params.id);
    const camera = db.prepare(query.getCameraQuery).get(id);

    if(camera){
        res
            .status(200)
            .json(camera);
    } else {
        res
            .status(404)
            .json({error: 'Camera not found'});
    }
}

export function createCamera(req,res){
    const newCamera = req.body;
    const name = newCamera.name;
    const company_id = newCamera.company_id;
    const year = newCamera.year;
    const iso_range = newCamera.iso_range;
    const all_res = newCamera.all_res;
    const all_fps = newCamera.all_res;
    const aperture_range = newCamera.aperture_range;
    const all_bitrates = newCamera.all_bitrates;
    db.prepare(query.postCameraQuery).run(name, company_id,year,iso_range,all_res,all_fps,aperture_range,all_bitrates);

    res
        .status(201)
        .json({message: "Camera added", created: newCamera});
}

export function updateCamera(req, res){
    const id = parseInt(req.params.id);
    const updatedCamera = req.body;

    const camera = db.prepare(query.getCameraQuery).get(id);


    if(camera){
        const name = updatedCamera.name || camera.name;
        const company_id = updatedCamera.company_id || camera.company_id;
        const year = updatedCamera.year || camera.year;
        const iso_range = updatedCamera.iso_range || camera.iso_range;
        const all_res = updatedCamera.all_res || camera.all_res;
        const all_fps = updatedCamera.all_res || camera.all_fps;
        const aperture_range = updatedCamera.aperture_range || camera.aperture_range;
        const all_bitrates = updatedCamera.all_bitrates || camera.all_bitrates;

        db.prepare(query.putCameraQuery).run(name, company_id, year, iso_range, all_res, all_fps, aperture_range, all_bitrates, id);

        res
            .status(200)
            .json({message: "Camera updated", updated: camera})
    } else{
        res
            .status(404)
            .json({error: "Camera not found"})
    }
}

export function removeCamera(req, res){
    const id = parseInt(req.params.id);
    const camIndex = db.prepare(query.getCameraQuery).get(id);

    if (camIndex !== undefined) {
        db.prepare(query.deleteCameraQuery).run(id);

        res
            .status(200)
            .json({ message: 'Camera deleted', deleted: camIndex});
    } else {
        res
            .status(404)
            .json({ error: 'Camera not found'});
    }
}

export function resetTable(req,res){
    db.prepare(query.dropCameras).run();
    db.prepare(query.createCamerasQuery).run();
    db.prepare(query.postCameraQuery).run("FX 30", 1, 2022, "100-32000", "4096*2160", "24-120", "F1.4", "9-280 Mbps");
    db.prepare(query.postCameraQuery).run("Dragon", 5, 2016, "100-32000", "4096*2160", "24-48", "F2.4", "30-160 Mbps");
    db.prepare(query.postCameraQuery).run("EOS 90D", 4, 2014, "100-32000", "1920*1080", "24-30", "F3.4", "25-75 Mbps");
    res
        .status(200)
        .json({message: "Done"});
}

