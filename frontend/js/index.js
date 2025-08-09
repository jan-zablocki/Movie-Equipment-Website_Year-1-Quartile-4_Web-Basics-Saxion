const table = document.getElementById('all-items-list-container');
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const searchValue = urlParams.get('search');


async function populateAll() {
    const camerasResponse = await fetch('http://localhost:3000/cameras');
    const camerasData = await camerasResponse.json();

    const microphonesResponse = await fetch('http://localhost:3000/microphones');
    const microphonesData = await microphonesResponse.json();

    populateTable(camerasData, microphonesData);
}

async function populateSearch(input){
    const camerasResponse = await fetch('http://localhost:3000/cameras/search/' + input);
    const camerasData = await camerasResponse.json();

    const microphonesResponse = await fetch('http://localhost:3000/microphones/search/' + input);
    const microphonesData = await microphonesResponse.json();

    populateTable(camerasData, microphonesData);
}

async function getBrandById(id){
    const response = await fetch(`http://localhost:3000/companies/${id}`);
    const data = await response.json();
    return data.name;
}

async function populateTable(camerasData, microphonesData) {
    for (const camera of camerasData) {
        const tr = document.createElement('tr');

        const companyName = await getBrandById(camera.company_id)

        const tdId = document.createElement('td');
        const tdName = document.createElement('td');
        const tdYear = document.createElement('td');

        tdId.innerHTML = '<a href="./items/camera.html?id=' + camera.id + '">' + camera.name + '</a>' ;
        tdName.innerHTML= '<a href="./items/company.html?id=' + camera.company_id + '">' + companyName + '</a>' ;
        tdYear.innerText = camera.year;

        tr.append(tdId, tdName, tdYear);
        table.appendChild(tr);
    }

    for (const microphone of microphonesData) {
        const tr = document.createElement('tr');

        const companyName = await getBrandById(microphone.company_id)

        const tdId = document.createElement('td');
        const tdName = document.createElement('td');
        const tdYear = document.createElement('td');

        tdId.innerHTML = '<a href="./items/microphone.html?id=' + microphone.id + '">' + microphone.name + '</a>' ;
        tdName.innerHTML= '<a href="./items/company.html?id=' + microphone.company_id + '">' + companyName + '</a>' ;
        tdYear.innerText = microphone.year;

        tr.append(tdId, tdName, tdYear);
        table.appendChild(tr);
    }
}

async function createTableRow(name, company, year) {
    const companyName = await getBrandById(company);

    const tr = document.createElement('tr');

    const tdName = document.createElement('td');
    tdName.innerText = name;

    const tdCompany = document.createElement('td');
    tdCompany.innerText = companyName;

    const tdYear = document.createElement('td');
    tdYear.innerText = year;

    tr.append(tdName, tdCompany, tdYear);
    return tr;
}

if (searchValue) {
    // Input exists in the "Search" parameter
    populateSearch(searchValue);
    console.log("Searched")
    // Perform any actions you need with the search value
} else {
    // No input in the "Search" parameter
    populateAll();
}






