const companyList = document.getElementById('company-list');
const cameraList = document.getElementById('camera-list');
const microphoneList = document.getElementById('microphone-list');

async function populateManager(){
    getCompanies();
    getCameras();
    getMicrophones();
}

async function getCameras(){
    const response = await fetch(`http://localhost:3000/cameras`);
    const data = await response.json();
    populateCameraList(data);

}

async function getMicrophones(){
    const response = await fetch(`http://localhost:3000/microphones`);
    const data = await response.json();
    populateMicrophoneList(data);
}

async function getCompanies(){
    const response = await fetch(`http://localhost:3000/companies`);
    const data = await response.json();
    populateCompanyList(data);
}

async function populateCompanyList(data){
    companyList.innerHTML = '';
    for (const item of data) {
        const tr = document.createElement('tr');

        const tdId = document.createElement('td');
        const tdName = document.createElement('td');
        const tdEditButton = document.createElement('td');
        const tdDeleteButton = document.createElement('td');

        tdId.innerText = item.id;
        tdName.innerHTML = '<a href="./items/company.html?id=' + item.id + '">' + item.name + '</a>';
        tdEditButton.innerHTML = '<a href="./items/companies/edit.html?id=' + item.id + '"><button>Edit</button></a>';
        tdDeleteButton.innerHTML = '<button onclick="removeCompany(' + item.id +')">Delete</button>';

        tr.append(tdId, tdName, tdEditButton, tdDeleteButton);

        companyList.appendChild(tr);
    }
}

async function populateCameraList(data){
    cameraList.innerHTML = '';
    for (const item of data) {
        const tr = document.createElement('tr');

        const tdId = document.createElement('td');
        const tdName = document.createElement('td');
        const tdEditButton = document.createElement('td');
        const tdDeleteButton = document.createElement('td');

        tdId.innerText = item.id;
        tdName.innerHTML = '<a href="./items/camera.html?id=' + item.id + '">' + item.name + '</a>';
        tdEditButton.innerHTML = '<a href="./items/cameras/edit.html?id=' + item.id + '"><button>Edit</button></a>';
        tdDeleteButton.innerHTML = '<button onclick="removeCamera(' + item.id +')">Delete</button>';

        tr.append(tdId, tdName, tdEditButton, tdDeleteButton);

        cameraList.appendChild(tr);
    }
}

async function populateMicrophoneList(data){
    microphoneList.innerHTML = '';
    for (const item of data) {
        const tr = document.createElement('tr');

        const tdId = document.createElement('td');
        const tdName = document.createElement('td');
        const tdEditButton = document.createElement('td');
        const tdDeleteButton = document.createElement('td');

        tdId.innerText = item.id;
        tdName.innerHTML = '<a href="./items/microphone.html?id=' + item.id + '">' + item.name + '</a>';
        tdEditButton.innerHTML = '<a href="./items/microphones/edit.html?id=' + item.id + '"><button>Edit</button></a>';
        tdDeleteButton.innerHTML = '<button onclick="removeMicrophone(' + item.id +')">Delete</button>';

        tr.append(tdId, tdName, tdEditButton, tdDeleteButton);

        microphoneList.appendChild(tr);
    }
}

async function removeCompany(id) {
    if (confirm("Are you sure you want to delete this company?")) {
        const remove = await fetch(`http://localhost:3000/companies/${id}`, {
            method: 'DELETE',
        })
        console.log(remove);
        location.reload();
    }
}

async function removeCamera(id){
    if (confirm("Are you sure you want to delete this camera?")) {
        const remove = await fetch(`http://localhost:3000/cameras/${id}`, {
            method: 'DELETE',
        })
        console.log(remove);
        location.reload();
    }
}

async function removeMicrophone(id){
    if (confirm("Are you sure you want to delete this microphone?")) {
        const remove = await fetch(`http://localhost:3000/microphones/${id}`, {
            method: 'DELETE',
        })
        console.log(remove);
        location.reload();
    }
}

populateManager();