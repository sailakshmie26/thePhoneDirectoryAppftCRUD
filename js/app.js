const API_URL = 'https://69626ab5d9d64c761907d4ce.mockapi.io/contacts';

let search = document.getElementById('search');

let form = document.getElementById('contactForm');
let contactList = document.getElementById('contactList')

let nameInput = document.getElementById('name');
let numberInput = document.getElementById('number');
let emailInput = document.getElementById('email');

let editId = "";

async function getContacts(){
  try{
    const res = await fetch(API_URL);
    const contacts = await res.json();
    displayContacts(contacts);
    } catch(error){
        alert("Unable to load contacts. Please try again later.")
    }
    
}

function displayContacts(list){
    contactList.innerHTML = '';

    if(list.length === 0){
        contactList.innerHTML = '<p style="text-align:center">No contacts found.</p>'
    }

    for(let i=0; i<list.length; i++){
        const contact = list[i];
        contactList.innerHTML += `
          <div class="row">          
            <p>${i+1}</p>
             <p>${contact.name}</p>
             <p>${contact.number}</p>
             <p>${contact.email}</p>
             <div class="actions">
             <button class="editBtn" onclick="editContact(${contact.id})">Edit</button>
             <button class="deleteBtn" onclick="deleteContact(${contact.id})">Delete</button>
             </div>
          </div>
        `
    }
}

form.addEventListener('submit', async (e)=>{
    e.preventDefault();

    const contactDetails ={
       name: nameInput.value,
       number: numberInput.value,
       email: emailInput.value
    };

    if(editId !== ""){
        await fetch(`${API_URL}/${editId}`,{
            method:"PUT",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(contactDetails),
        })
        editId = "";
        form.querySelector("button").innerText = "Add Contact"
        getContacts();
    } else{
            await fetch(API_URL, {
            method:"POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(contactDetails),
});
    }

form.reset();
getContacts();

});

async function editContact(id){
    const response = await fetch(`${API_URL}/${id}`)
    const contact = await response.json()

    nameInput.value = contact.name;
    numberInput.value = contact.number;
    emailInput.value = contact.email;

    editId = id
    form.querySelector("button").innerText = 'Update Contact'
}

async function deleteContact(id){
    await fetch(`${API_URL}/${id}`,{
        method: "DELETE",
    });
    getContacts();
}

search.addEventListener('input', async function(){
    const res = await fetch(API_URL)
    const contacts = await res.json()
    let result = []

    for(let i=0; i<contacts.length; i++){
        const contact = contacts[i]

        if(contact.name.toLowerCase().includes(search.value.toLowerCase()) || 
           contact.number.includes(search.value)){
            result.push(contact)
        }        
    }
    displayContacts(result);
})


getContacts();


