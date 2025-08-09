const page = document.getElementById('page');

async function getCompanyIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function getCompanies(){
    const id = await getCompanyIdFromURL();
    const response = await fetch(`http://localhost:3000/companies/` + id);
    const data = await response.json();
    populatePage(data);
}

async function populatePage(data){
    page.innerHTML = '';

    const h1Title = document.createElement('h1');
    const pLegalName = document.createElement('p');
    const pAddress = document.createElement('p');
    const pYear = document.createElement('p');

    h1Title.innerText = data.name
    pLegalName.innerText = "Legal name: " + data.legalName;
    pAddress.innerText = "Headquarter Address: " + data.address;
    pYear.innerText = "Year of founding: " + data.year;

    page.append(h1Title, pLegalName, pAddress, pYear);
}

getCompanies();