const page = document.getElementById('page');

async function getMicrophoneIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function getMicrophone() {
    const id = await getMicrophoneIdFromURL();
    const response = await fetch(`http://localhost:3000/microphones/${id}`);
    const data = await response.json();
    populatePage(data);
}

async function populatePage(data) {
    page.innerHTML = '';

    const brandName = await getBrandById(data.company_id);

    const h1Title = document.createElement('h1');
    const pCompanyId = document.createElement('p');
    const pYear = document.createElement('p');
    const pInput = document.createElement('p');
    const pDynamicRange = document.createElement('p');
    const pVoltage = document.createElement('p');
    const pFrequencyRange = document.createElement('p');
    const pImpedance = document.createElement('p');

    h1Title.innerText = brandName + " " + data.name;
    pCompanyId.innerText = "Company: " + brandName;
    pYear.innerText = "Year: " + data.year;
    pInput.innerText = "Input: " + data.input;
    pDynamicRange.innerText = "Dynamic Range (dB): " + data.d_range_db;
    pVoltage.innerText = "Voltage: " + data.voltage;
    pFrequencyRange.innerText = "Frequency Range: " + data.frequency_range;
    pImpedance.innerText = "Impedance: " + data.impedance;

    page.append(h1Title, pCompanyId, pYear, pInput, pDynamicRange, pVoltage, pFrequencyRange, pImpedance);
}

async function getBrandById(id){
    const response = await fetch(`http://localhost:3000/companies/${id}`);
    const data = await response.json();
    return data.name;
}

getMicrophone();
