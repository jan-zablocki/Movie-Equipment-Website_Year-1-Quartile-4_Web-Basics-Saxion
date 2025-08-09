const makePost = document.getElementById('post-microphone');
const makePut = document.getElementById('put-microphone');

if (makePost !== null) {
    makePost.addEventListener('submit', event => {
        event.preventDefault();

        const microphoneName = document.getElementById('microphoneName').value;
        const companyID = document.getElementById('companyID').value;
        const releaseYear = document.getElementById('releaseYear').value;
        const inputType = document.getElementById('inputType').value;
        const dynamicRange = document.getElementById('dynamicRange').value;
        const operatingVoltage = document.getElementById('operatingVoltage').value;
        const frequencyRange = document.getElementById('frequencyRange').value;
        const impedance = document.getElementById('impedance').value;

        const json = {
            name: microphoneName,
            company_id: companyID,
            year: releaseYear,
            input: inputType,
            d_range_db: dynamicRange,
            voltage: operatingVoltage,
            frequency_range: frequencyRange,
            impedance: impedance
        };

        postMicrophone(json);
    });
}

if (makePut !== null) {
    makePut.addEventListener('submit', event => {
        event.preventDefault();

        const microphoneName = document.getElementById('microphoneName').value;
        const companyID = document.getElementById('companyID').value;
        const releaseYear = document.getElementById('releaseYear').value;
        const inputType = document.getElementById('inputType').value;
        const dynamicRange = document.getElementById('dynamicRange').value;
        const operatingVoltage = document.getElementById('operatingVoltage').value;
        const frequencyRange = document.getElementById('frequencyRange').value;
        const impedance = document.getElementById('impedance').value;

        const updatedMicrophone = {
            name: microphoneName,
            company_id: companyID,
            year: releaseYear,
            input: inputType,
            d_range_db: dynamicRange,
            voltage: operatingVoltage,
            frequency_range: frequencyRange,
            impedance: impedance
        };

        putMicrophone(updatedMicrophone);
    });
}

async function getMicrophoneIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function fetchMicrophoneDetails() {
    const id = await getMicrophoneIdFromURL();
    const response = await fetch(`http://localhost:3000/microphones/${id}`);
    const data = await response.json();
    document.getElementById('microphoneName').value = data.name;
    document.getElementById('companyID').value = data.company_id;
    document.getElementById('releaseYear').value = data.year;
    document.getElementById('inputType').value = data.input;
    document.getElementById('dynamicRange').value = data.d_range_db;
    document.getElementById('operatingVoltage').value = data.voltage;
    document.getElementById('frequencyRange').value = data.frequency_range;
    document.getElementById('impedance').value = data.impedance;
}

async function postMicrophone(data) {
    const response = await fetch('http://localhost:3000/microphones', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        console.log("Microphone information created");
        window.location.href = '../../manage.html';
    } else {
        alert("Failed to create microphone information");
        console.error('Error:', response);
    }
}

async function putMicrophone(data) {
    const id = await getMicrophoneIdFromURL();
    const response = await fetch(`http://localhost:3000/microphones/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        console.log('Microphone information updated');
        window.location.href = '../../manage.html';
    } else {
        alert('Failed to update microphone');
        console.error('Error:', response);
    }
}

if (makePut !== null) {
    fetchMicrophoneDetails();
}
