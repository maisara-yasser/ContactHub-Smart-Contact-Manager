// "use strict"

const addBtn = document.querySelector(".btn.btn-purple");
const addForm = document.querySelector("#addNewContact");
const exitMark = document.querySelector(".icon.exit");
const avatarInput = document.querySelector("#avatarInput");
const fullName = document.querySelector("#fullName"); 
const phoneNum = document.querySelector("#phoneNum");
const emailAddress = document.querySelector("#emailAddress");
const inputAddress = document.querySelector("#inputAddress");
const selectGroup = document.querySelector("#selectGroup");
const notes = document.querySelector("#notes");
const gridCheck1 = document.querySelector("#gridCheck1");
const gridCheck2 = document.querySelector("#gridCheck2");
const cancelBtn = document.querySelector(".btn.cancelBtn");
const saveBtn = document.querySelector(".btn.saveBtn");
const displaySection = document.querySelector("#displayContact .row");
const totalContact = document.querySelector(".total .text span");
const favContact = document.querySelector(".favorites .text span");
const emergContact = document.querySelector(".emergency .text span");
const emptyContact = document.querySelector(".emptyContact");
const displayFav = document.querySelector("#displayFav .row");
const displayEme = document.querySelector("#displayEme .row");
const emptyFav = document.querySelector("#emptyFav");
const emptyEme = document.querySelector("#emptyEme");
const searchInput = document.querySelector("#searchInput");

let currentIndex = null;
let currentSearch = "";
// open form function 
addBtn.addEventListener("click", function(){
    addForm.classList.remove("d-none");
});
// close form function
let closeAddScreen =  () => addForm.classList.add("d-none");

exitMark.addEventListener("click",function(){
    closeAddScreen();
});
cancelBtn.addEventListener("click",function(){
    closeAddScreen();
});

// array for Contact list
const contactList =[];
// Letters bg-color
const avatarBGColor= [
    "avatar-1",
    "avatar-2",
    "avatar-3",
    "avatar-4",
    "avatar-5",
    "avatar-6",
    "avatar-7",
    "avatar-8",
    "avatar-9",
    "avatar-10"
];
// save contact function
function saveContact(){
    let isEdit = currentIndex !== null;
    if(validation()){
        // console.log("test run");
        let randomClass = avatarBGColor[Math.floor(Math.random() * avatarBGColor.length)];
        const contacts = {
            avatarImage: avatarInput.files[0]?.name || (currentIndex !== null ? contactList[currentIndex].avatarImage : ""),
            avatarColor: currentIndex !== null ? contactList[currentIndex].avatarColor : randomClass,
            name: fullName.value,
            phone: phoneNum.value,
            email: emailAddress.value,
            address: inputAddress.value,
            group: selectGroup.value,
            notes: notes.value,
            favorite: gridCheck1.checked,
            emergency: gridCheck2.checked,
        };

        if(currentIndex === null){
            contactList.push(contacts);
        }else{
            contactList[currentIndex] = contacts;
            currentIndex = null;
        }
        
        if(currentSearch !== ""){
            searchOnContact(currentSearch);
        }else{
            displayContact(contactList);
        }
        updateStatics();
        clearForm();
        closeAddScreen();
        checkEmpty();
        displayFavorites();
        displayEmergency();
        let successAdd = Swal.fire({
            title: isEdit ? "Updated!" : "Added!",
            text: isEdit 
                ? "Contact has been updated successfully."
                : "Contact has been added successfully.",
            icon: "success",
            showConfirmButton: false
        });
        setTimeout(function (){
            successAdd.close();
        }, 1500);
        saveToLocalStorage(contactList);
        // saveContact();
    }
}
saveBtn.addEventListener("click",function(){
    saveContact();
});

// Display Contact function
function displayContact(list){
    let item = "";
    for (let i = 0; i < list.length; i++) {
        let index = contactList.indexOf(list[i]);
        // console.log(list[i].group);
        let groupClass = "";

        if (list[i].group === "work") {
            groupClass = "work";
        } else if (list[i].group === "family") {
            groupClass = "family";
        } else if (list[i].group === "friends") {
            groupClass = "friends";
        } else if (list[i].group === "school") {
            groupClass = "school";
        } else {
            groupClass = "other";
        }
        let nameContact = list[i].name.trim().split(" ");
        let firstLetter = nameContact[0][0];
        let lastLetter = nameContact[nameContact.length - 1][0];
        let letters ;
        if(nameContact.length > 1 ){
            letters = firstLetter + lastLetter;

        }else{
            letters = firstLetter ;
        }

        item += `<div id="contactItem" class="contactItem col-md-6 ">
                                    <div class="inner d-flex flex-column h-100 bg-white shadow-sm ">
                                        <div class="contain">
                                            <div class="head mb-3 d-flex position-relative align-items-center gap-3">
                                                <div class="letter ${list[i].avatarColor} position-relative d-flex align-items-center justify-content-center ${list[i].avatarImage ? "d-none" : ""}">
                                                    <span class="text-white text-uppercase">${letters}</span>
                                                </div>
                                                <div class="userImg position-relative overflow-hidden d-flex align-items-center justify-content-center ${list[i].avatarImage ? "" : "d-none"}">
                                                    <img src="./images/${list[i].avatarImage}" class="w-100 object-fit-cover" alt="">
                                                </div>
                                                <div class="favIcon position-absolute rounded-circle d-flex align-items-center justify-content-center ${list[i].favorite === true ? "" : "d-none"}" id="favIcon">
                                                    <div class="inner rounded-circle d-flex align-items-center justify-content-center">
                                                        <i class="fa-solid fa-star text-white"></i>
                                                    </div>
                                                </div>
                                                <div class="emegIcon position-absolute rounded-circle d-flex align-items-center justify-content-center ${list[i].emergency === true ? "" : "d-none"}" id="emegIcon">
                                                    <div class="inner rounded-circle d-flex align-items-center justify-content-center">
                                                        <i class="fa-solid fa-heart-pulse text-white"></i>
                                                    </div>
                                                </div>
                                                <div class="text">
                                                    <h3 class="mb-0">${list[i].name}</h3>
                                                    <div class="containNum d-flex mt-1">
                                                        <div class="phoneNum me-2  d-flex align-items-center justify-content-center">
                                                            <i class="fa-solid fa-phone "></i>
                                                        </div>
                                                        <span>${list[i].phone}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="mail d-flex mb-2 align-items-center gap-1 ${list[i].email  ? "" : "d-none"}">
                                                <div class="mailIcon me-2 d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-envelope"></i>
                                                </div>
                                                <span>${list[i].email}</span>
                                            </div>
                                            <div class="location d-flex align-items-center gap-1 ${list[i].address  ? "" : "d-none"}">
                                                <div class="locationIcon me-2 d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-location-dot"></i>
                                                </div>
                                                <span>${list[i].address}</span>
                                            </div>
                                            <div class="d-flex category ">
                                                <div class="group ${list[i].group ? "" : "d-none"}">
                                                    <span class="group ${groupClass}">
                                                        ${list[i].group}
                                                    </span>
                                                </div>
                                                <div class="emergencyBar d-flex align-items-center gap-1 ${list[i].emergency === true ? "" : "d-none"}">
                                                    <div class="emrgIcon ">
                                                        <i class="fa-solid fa-heart-pulse"></i>
                                                    </div>
                                                    <span>emergency</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="footer d-flex justify-content-between">
                                            <div class="links d-flex align-items-center gap-2">
                                                <a href="tel:${list[i].phone}" class="text-decoration-none d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-phone "></i>
                                                </a>
                                                <a href="mailto:${list[i].email}" class="text-decoration-none d-flex align-items-center justify-content-center ${list[i].email  ? "" : "d-none"}">
                                                    <i class="fa-solid fa-envelope"></i>
                                                </a>
                                            </div>
                                            <div class="actions d-flex align-items-center ">
                                                <button class="favBtn border-0 me-2 d-flex align-items-center justify-content-center"  data-index="${index}">
                                                    <i class="fa-solid fa-star "></i>
                                                </button>
                                                <button class="emrgBtn border-0 me-2 d-flex align-items-center justify-content-center" data-index="${index}">
                                                    <i class="fa-solid fa-heart-pulse"></i>
                                                </button>
                                                <button class="editIcon border-0 me-2 d-flex align-items-center justify-content-center" data-index="${index}">
                                                    <i class="fa-solid fa-pencil-alt"></i>
                                                </button>
                                                <button class="deleteIcon border-0 me-2 d-flex align-items-center justify-content-center" data-index="${index}">
                                                    <i class="fa-solid fa-trash"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>`
    }
    displaySection.innerHTML = item;
    // closeAddScreen();
}
// display Favorite
function displayFavorites(){
    let box = "";
    
    for(let i = 0; i < contactList.length; i++){
        if(contactList[i].favorite === true){
            let nameContact = contactList[i].name.trim().split(" ");
            let firstLetter = nameContact[0][0];
            let lastLetter = nameContact[nameContact.length - 1][0];
            let letters ;
            if(nameContact.length > 1 ){
                letters = firstLetter + lastLetter;

            }else{
                letters = firstLetter ;
            }
            
            box += `<div class="miniContact col-md-6 col-xl-12">
                        <a href="tel:${contactList[i].phone}" class="text-decoration-none d-flex align-items-center justify-content-between">
                            <div class=" d-flex align-items-center gap-3">
                                <div class="userImg d-flex overflow-hidden align-items-center justify-content-center ${contactList[i].avatarImage ? "" : "d-none"}">
                                    <img src="./images/${contactList[i].avatarImage}" class="w-100 object-fit-cover" alt="">
                                </div>
                                <div class="letterUser ${contactList[i].avatarColor}  d-flex align-items-center justify-content-center  ${contactList[i].avatarImage ? "d-none" : ""}">
                                    <span class="text-white text-uppercase">${letters}</span>
                                </div>
                                <div class="text">
                                    <h6 class="mb-0">${contactList[i].name}</h6>
                                    <span>${contactList[i].phone}</span>
                                </div>
                            </div>
                            <span class="containIcon d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-phone "></i>
                            </span>
                        </a>
                    </div>`;
        }
    }
    displayFav.innerHTML = box;
    if(box === ""){
        emptyFav.classList.remove("d-none");
    }else{
        emptyFav.classList.add("d-none");
    }
}
// display emergency
function displayEmergency(){

    let box = "";
    for(let i = 0; i < contactList.length; i++){
        if(contactList[i].emergency === true){
            let nameContact = contactList[i].name.trim().split(" ");
            let firstLetter = nameContact[0][0];
            let lastLetter = nameContact[nameContact.length - 1][0];
            let letters ;
            if(nameContact.length > 1 ){
                letters = firstLetter + lastLetter;

            }else{
                letters = firstLetter ;
            }
            box += `<div class="miniContact col-md-6 col-xl-12">
                        <a href="tel:${contactList[i].phone}" class="text-decoration-none d-flex align-items-center justify-content-between">
                            <div class=" d-flex align-items-center gap-3">
                                <div class="userImg d-flex overflow-hidden align-items-center justify-content-center ${contactList[i].avatarImage ? "" : "d-none"}">
                                    <img src="./images/${contactList[i].avatarImage}" class="w-100 object-fit-cover" alt="">
                                </div>
                                <div class="letterUser ${contactList[i].avatarColor}  d-flex align-items-center justify-content-center  ${contactList[i].avatarImage ? "d-none" : ""}">
                                    <span class="text-white text-uppercase">${letters}</span>
                                </div>
                                <div class="text">
                                    <h6 class="mb-0">${contactList[i].name}</h6>
                                    <span>${contactList[i].phone}</span>
                                </div>
                            </div>
                            <span class="containIcon d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-phone "></i>
                            </span>
                        </a>
                    </div>`;
        }
    }
    displayEme.innerHTML = box;
    if(box === ""){
        emptyEme.classList.remove("d-none");
    }else{
        emptyEme.classList.add("d-none");
    }
}
// save to local storage function
function saveToLocalStorage(contactList) {
    localStorage.setItem("contactList", JSON.stringify(contactList));
}
function getDataFromLocalStorage() {
    const contactsInStorage = JSON.parse(localStorage.getItem("contactList"))
    // console.log(contactsInStorage);
    if (contactsInStorage) {
        contactList.push(...contactsInStorage);
        displayContact(contactList);
    }
    updateStatics();
    checkEmpty();
    displayFavorites();
    displayEmergency();
}
getDataFromLocalStorage();
// clear form function
function clearForm(){
    avatarInput.value = "";
    fullName.value = "";
    phoneNum.value = "";
    emailAddress.value = "";
    inputAddress.value = "";
    selectGroup.value = "";
    notes.value = "";
    gridCheck1.checked = false;
    gridCheck2.checked = false;
}

// delete item function
displaySection.addEventListener("click", function (e) {
    const deleteBtn = e.target.closest(".deleteIcon");

    if (deleteBtn) {

        const index = deleteBtn.dataset.index;
        const contactName = contactList[index].name;

        Swal.fire({
            title: "Delete Contact?",
            text: `Are you sure you want to delete ${contactName}? This action cannot be undone.`,
            icon: "warning",
            confirmButtonColor: "#dc3545",
            cancelButtonColor: "#6c757d",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel"
        }).then(function(res){
            
            if (res.isConfirmed) { 
                contactList.splice(index, 1);
                
                let successDelete =  Swal.fire({
                    title: "Deleted!",
                    text: "Contact has been Delete successfully.",
                    icon: "success",
                    showConfirmButton: false
                });
                setTimeout(function (){
                    successDelete.close();
                }, 1500);
                saveToLocalStorage(contactList);
                displayContact(contactList);
                updateStatics();
                checkEmpty();
                displayFavorites();
                displayEmergency();
            }
        })
    }

});

// add favorite function
displaySection.addEventListener("click", function (e) {
    const favBtn = e.target.closest(".favBtn");

    if (favBtn) {
        const index = favBtn.dataset.index;

        contactList[index].favorite = !contactList[index].favorite;
        saveToLocalStorage(contactList);
        displayContact(contactList);
        updateStatics();
        displayFavorites();
    }
});
// add emergency function
displaySection.addEventListener("click", function (e) {
    const emrgBtn = e.target.closest(".emrgBtn");

    if (emrgBtn) {
        const index = emrgBtn.dataset.index;

        contactList[index].emergency = !contactList[index].emergency;
        saveToLocalStorage(contactList);
        displayContact(contactList);
        updateStatics();
        displayEmergency();
    }
});
// validation
function validation() {
    
    let nameRegex = /^[A-Za-z\u0600-\u06FF ]{2,50}$/;
    const duplicateContact = contactList.find((contact) => contact.phone === phoneNum.value && contact !== contactList[currentIndex]);
    let phoneRegex = /^01[0-9]{9}$/;
    if (fullName.value.trim() === "" ) {
        Swal.fire({
            title: "Missing Name!",
            text: "Please enter a name for the contact!",
            icon: "error",
        });
        return false;
    }else if(!nameRegex.test(fullName.value)){
        Swal.fire({
            title: "Missing Name!",
            text: "Please enter a name for the contact!",
            icon: "error",
        });
        return false;
    }else if(phoneNum.value.trim() === ""){
        Swal.fire({
            title: "Missing Phone Number!",
            text: "Please enter a phone number for the contact!",
            icon: "error",
        });
        return false;
    }else if(!phoneRegex.test(phoneNum.value)){
        Swal.fire({
            title: "Missing Phone Number!",
            text: "Please enter a phone number for the contact!",
            icon: "error",
        });
        return false;
    }else if (duplicateContact) {
        Swal.fire({
            title: "Duplicate Phone Number!",
            text: `A contact with this phone number already exists: ${duplicateContact.name}`,
            icon: "error",
        });
        return false;
    }
    return true;
}
const errorMsg1 = document.querySelector(".validationText");
const errorMsg2 = document.querySelector(".validationNum");
fullName.addEventListener("input", function(){
    let regex = /^[A-Za-z\u0600-\u06FF ]{2,50}$/;
    if (regex.test(fullName.value)){
        errorMsg1.classList.add("d-none");
    }else{
        errorMsg1.classList.remove("d-none");
    }
})
phoneNum.addEventListener("input", function(){
    let regex = /^01[0-9]{9}$/;
    if (regex.test(phoneNum.value)){
        errorMsg2.classList.add("d-none");
    }else{
        errorMsg2.classList.remove("d-none");
    }
});


// function Update statics
function updateStatics(){
    totalContact.innerHTML = contactList.length

    let favCounter = 0;
    let emergCounter = 0;

    for(let i = 0 ; i < contactList.length ; i++){
        if(contactList[i].favorite){
            favCounter ++;
        }
        if(contactList[i].emergency){
            emergCounter ++;
        }
    }
    favContact.innerHTML = favCounter;
    emergContact.innerHTML = emergCounter;
}

// empty contact
function checkEmpty(){
    // console.log(contactList.length);
    
    if(contactList.length === 0){
        emptyContact.classList.remove("d-none");
    }else{
        emptyContact.classList.add("d-none");
    }
}


// Function to Set Form Update
function setFormToEdit(index){
    console.log(contactList[index]);
    // avatarInput.value = contactList[index].avatarImage;
    fullName.value = contactList[index].name;
    phoneNum.value = contactList[index].phone;
    emailAddress.value = contactList[index].email;
    inputAddress.value = contactList[index].address;
    selectGroup.value = contactList[index].group;
    notes.value = contactList[index].notes;
    gridCheck1.checked = contactList[index].favorite;
    gridCheck2.checked = contactList[index].emergency;
}
displaySection.addEventListener("click", function (e){
    const editBtn = e.target.closest(".editIcon");
    if(editBtn){
        currentIndex = editBtn.dataset.index;

        setFormToEdit(currentIndex);
        addForm.classList.remove("d-none");
    }
})

// function to search on contact

function searchOnContact(searchTerm){
    currentSearch = searchTerm;
    let searchList = [];
    for(let i = 0; i < contactList.length; i++){
        if(
            contactList[i].name.toLowerCase().includes(searchTerm) ||
            contactList[i].phone.includes(searchTerm) ||
            contactList[i].email.toLowerCase().includes(searchTerm)
        ){
            searchList.push(contactList[i]);
        }
    }
    displayContact(searchList);
}

searchInput.addEventListener("input", function(){
    let searchTerm = searchInput.value.trim().toLowerCase();
    if(searchTerm !== ""){
        searchOnContact(searchTerm);
    }else{
        currentSearch = "";
        displayContact(contactList);
    }
});
