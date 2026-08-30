import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  // Store all notes
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");

    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // Store search text
  const [searchTerm, setSearchTerm] = useState("");

  // Store the note currently being edited
  const [editingNote, setEditingNote] = useState(null);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // CREATE
  const addNote = (note) => {
    const newNote = {
      id: Date.now(),
      title: note.title,
      content: note.content,
    };

    setNotes((previousNotes) => [
      newNote,
      ...previousNotes,
    ]);
  };

  // UPDATE
  const updateNote = (id, updatedNote) => {
    setNotes((previousNotes) =>
      previousNotes.map((note) =>
        note.id === id
          ? {
              ...note,
              title: updatedNote.title,
              content: updatedNote.content,
            }
          : note
      )
    );

    setEditingNote(null);
  };

  // DELETE
  const deleteNote = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) {
      return;
    }

    setNotes((previousNotes) =>
      previousNotes.filter((note) => note.id !== id)
    );
  };

  // EDIT
  const editNote = (note) => {
    setEditingNote(note);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // SEARCH
  const filteredNotes = notes.filter((note) => {
    const search = searchTerm.toLowerCase();

    return (
      note.title.toLowerCase().includes(search) ||
      note.content.toLowerCase().includes(search)
    );
  });

  return (
    <div className="app">
      <header className="header">
        <h1>My Notes</h1>

        <p>
          Create, organize and manage your notes
        </p>
      </header>

      <main className="container">

        {/* Search */}
        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Add/Edit Form */}
        <NoteForm
          onAddNote={addNote}
          editingNote={editingNote}
          onUpdateNote={updateNote}
          onCancelEdit={() => setEditingNote(null)}
        />

        {/* Notes */}
        <NoteList
          notes={filteredNotes}
          onEdit={editNote}
          onDelete={deleteNote}
        />

      </main>
    </div>
  );
}

export default App;