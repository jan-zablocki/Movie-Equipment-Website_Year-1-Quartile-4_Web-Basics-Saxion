const makePost = document.getElementById('post-camera');
const makePut = document.getElementById('put-camera');

if (makePost !== null) {
    makePost.addEventListener('submit', event => {
        event.preventDefault();

        const cameraName = document.getElementById('cameraName').value;
        const companyID = document.getElementById('companyID').value;
        const releaseYear = document.getElementById('releaseYear').value;
        const isoRange = document.getElementById('isoRange').value;
        const resolution = document.getElementById('resolution').value;
        const frameRate = document.getElementById('framerate').value;
        const apertureRange = document.getElementById('apertureRange').value;
        const bitrates = document.getElementById('bitrates').value;

        const json = {
            name: cameraName,
            company_id: companyID,
            year: releaseYear,
            iso_range: isoRange,
            all_res: resolution,
            all_fps: frameRate,
            aperture_range: apertureRange,
            all_bitrates: bitrates
        };

        postCamera(json);
    });
}

if (makePut !== null) {
    makePut.addEventListener('submit', event => {
        event.preventDefault();

        const cameraName = document.getElementById('cameraName').value;
        const companyID = document.getElementById('companyID').value;
        const releaseYear = document.getElementById('releaseYear').value;
        const isoRange = document.getElementById('isoRange').value;
        const resolution = document.getElementById('resolution').value;
        const frameRate = document.getElementById('framerate').value;
        const apertureRange = document.getElementById('apertureRange').value;
        const bitrates = document.getElementById('bitrates').value;

        const updatedCamera = {
            name: cameraName,
            company_id: companyID,
            year: releaseYear,
            iso_range: isoRange,
            all_res: resolution,
            all_fps: frameRate,
            aperture_range: apertureRange,
            all_bitrates: bitrates
        };

        putCamera(updatedCamera);
    });
}

async function getCameraIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function fetchCameraDetails() {
    const id = await getCameraIdFromURL();
    const response = await fetch(`http://localhost:3000/cameras/${id}`);
    const data = await response.json();
    document.getElementById('cameraName').value = data.name;
    document.getElementById('companyID').value = data.company_id;
    document.getElementById('releaseYear').value = data.year;
    document.getElementById('isoRange').value = data.iso_range;
    document.getElementById('resolution').value = data.all_res;
    document.getElementById('framerate').value = data.all_fps;
    document.getElementById('apertureRange').value = data.aperture_range;
    document.getElementById('bitrates').value = data.all_bitrates;
}

async function postCamera(data) {
    const response = await fetch('http://localhost:3000/cameras', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        console.log("Camera information created");
        window.location.href = '../../manage.html';
    } else {
        alert("Failed to create camera information");
        console.error('Error:', response);
    }
}

async function putCamera(data) {
    const id = await getCameraIdFromURL();
    const response = await fetch(`http://localhost:3000/cameras/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        console.log('Camera information updated');
        window.location.href = '../../manage.html';
    } else {
        alert('Failed to update camera');
        console.error('Error:', response);
    }
}

if (makePut !== null) {
    fetchCameraDetails();
}
