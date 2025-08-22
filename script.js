
        const noteInput = document.getElementById('noteInput');
        const addBtn = document.getElementById('addBtn');
        const notesList = document.getElementById('notesList');

        // Load notes from localStorage
        function loadNotes() {
            notesList.innerHTML = '';
            const notes = JSON.parse(localStorage.getItem('notes') || '[]');
            notes.forEach((note, idx) => {
                const noteDiv = document.createElement('div');
                noteDiv.className = 'note';
                noteDiv.textContent = note;
                const delBtn = document.createElement('button');
                delBtn.className = 'deleteBtn';
                delBtn.textContent = 'Delete';
                delBtn.onclick = () => deleteNote(idx);
                noteDiv.appendChild(delBtn);
                notesList.appendChild(noteDiv);
            });
        }

        function addNote() {
            const note = noteInput.value.trim();
            if (note) {
                const notes = JSON.parse(localStorage.getItem('notes') || '[]');
                notes.unshift(note);
                localStorage.setItem('notes', JSON.stringify(notes));
                noteInput.value = '';
                loadNotes();
            }
        }

        function deleteNote(idx) {
            const notes = JSON.parse(localStorage.getItem('notes') || '[]');
            notes.splice(idx, 1);
            localStorage.setItem('notes', JSON.stringify(notes));
            loadNotes();
        }

        addBtn.addEventListener('click', addNote);
        noteInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                addNote();
            }
        });

        loadNotes();