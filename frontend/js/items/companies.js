const makePost = document.getElementById('post-company');
const makePut = document.getElementById('put-company');

if (makePost !== null) {
    makePost.addEventListener('submit', event => {
        event.preventDefault();

        const brand = document.getElementById('brand').value;
        const company = document.getElementById('company').value;
        const address = document.getElementById('address').value;
        const year = document.getElementById('year').value;

        const json = {
            name: brand,
            legalName: company,
            address: address,
            year: year
        };

        postCompany(json);
    });
}

if(makePut !== null) {
    makePut.addEventListener('submit', event => {
        event.preventDefault();

        const brand = document.getElementById('brand').value;
        const company = document.getElementById('company').value;
        const address = document.getElementById('address').value;
        const year = document.getElementById('year').value;

        const updatedCompany = {
            name: brand,
            legalName: company,
            address: address,
            year: year
        };

        putCompany(updatedCompany);
    });
}

async function getCompanyIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function fetchCompanyDetails() {
    const id = await getCompanyIdFromURL();
    const response = await fetch(`http://localhost:3000/companies/${id}`)
    const data = await response.json();
    document.getElementById('brand').value = data.name;
    console.log(data.name)
    document.getElementById('company').value = data.legalName;
    document.getElementById('address').value = data.address;
    document.getElementById('year').value = data.year;
}

async function postCompany(data) {
    const response = await fetch('http://localhost:3000/companies', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })

    if (response.ok) {
        console.log("Company information created")
        window.location.href = '../../manage.html';
    } else {
        alert("Failed to create company information");
        console.error('Error:', respone);

    }
}

async function putCompany(data) {
    const id = await getCompanyIdFromURL();
    const response = await fetch(`http://localhost:3000/companies/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    if(response.ok){
        console.log('Company information updated');
        window.location.href = '../../manage.html';
    } else {
        alert('Failed to update company');
        console.error('Error:', response);
    }

}

if(makePut !== null){
    fetchCompanyDetails();
}







