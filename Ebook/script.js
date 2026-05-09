


// ================= MENU TOGGLE =================
let menu = document.querySelector('#menu');
let navbar = document.querySelector('.navbar');

if (menu) {
    menu.onclick = () => {
        navbar.classList.toggle('active');
    };
}

// ================= LOGIN FORM =================
let loginBtn = document.querySelector('#login-btn');
let closeLoginBtn = document.querySelector('#close-login-btn');
let loginForm = document.querySelector('.login-form-container');

if (loginBtn) {
    loginBtn.onclick = () => {
        loginForm.classList.add('active');
    };
}

if (closeLoginBtn) {
    closeLoginBtn.onclick = () => {
        loginForm.classList.remove('active');
    };
}

window.onscroll = () => {
    navbar.classList.remove('active');
    loginForm.classList.remove('active');                                                                                          
};

// ================= NOTES APP =================
const createBtn = document.querySelector('.create-btn');
const notesContainer = document.querySelector('.notes-container');

// Load saved notes
function showNotes() {
    const savedNotes = localStorage.getItem('notes');

    if (savedNotes) {                                                              
        notesContainer.innerHTML = savedNotes;

        // Ensure every loaded note has a delete icon
        document.querySelectorAll('.input-box').forEach(note => {
            if (!note.querySelector('img')) {
                const img = document.createElement('img');
                img.src = 'images/delete.png';
                img.alt = 'Delete';
                note.appendChild(img);
            }
        });

        // Save corrected notes back to localStorage
        updateStorage();
    }
}

// Save notes
function updateStorage() {
    localStorage.setItem('notes', notesContainer.innerHTML);
}

// Create new note
if (createBtn) {
    createBtn.addEventListener('click', () => {
        const inputBox = document.createElement('p');
        const img = document.createElement('img');

        inputBox.className = 'input-box';
        inputBox.setAttribute('contenteditable', 'true');

        img.src = 'images/delete.png';
        img.alt = 'Delete';

        // IMPORTANT: append icon to note
        inputBox.appendChild(img);

        // IMPORTANT: append note to container
        notesContainer.appendChild(inputBox);

        updateStorage();
    });
}

// Delete notes
notesContainer.addEventListener('click', function (e) {
    if (e.target.tagName === 'IMG') {
        e.target.parentElement.remove();
        updateStorage();
    }
});

// Save while typing
notesContainer.addEventListener('keyup', function () {
    updateStorage();
});


