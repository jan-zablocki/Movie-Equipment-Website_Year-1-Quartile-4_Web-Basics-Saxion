const page = document.getElementById('page');

async function getCameraIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function getCamera() {
    const id = await getCameraIdFromURL();
    const response = await fetch(`http://localhost:3000/cameras/${id}`);
    const data = await response.json();
    populatePage(data);
}

async function populatePage(data) {
    page.innerHTML = '';

    const brandName = await getBrandById(data.company_id);

    const h1Title = document.createElement('h1');
    const pCompanyId = document.createElement('p');
    const pYear = document.createElement('p');
    const pIsoRange = document.createElement('p');
    const pResolution = document.createElement('p');
    const pFpsRange = document.createElement('p');
    const pApertureRange = document.createElement('p');
    const pBitrates = document.createElement('p');

    h1Title.innerText = brandName + " " + data.name;
    pCompanyId.innerText = "Company: " + brandName;
    pYear.innerText = "Year: " + data.year;
    pIsoRange.innerText = "ISO Range: " + data.iso_range;
    pResolution.innerText = "Resolution: " + data.all_res;
    pFpsRange.innerText = "FPS Range: " + data.all_fps;
    pApertureRange.innerText = "Aperture Range: " + data.aperture_range;
    pBitrates.innerText = "Bitrates: " + data.all_bitrates;

    page.append(h1Title, pCompanyId, pYear, pIsoRange, pResolution, pFpsRange, pApertureRange, pBitrates);
}

async function getBrandById(id){
    const response = await fetch(`http://localhost:3000/companies/${id}`);
    const data = await response.json();
    return data.name;
}




getCamera();
