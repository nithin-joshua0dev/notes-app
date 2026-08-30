import NoteCard from "./NoteCard";

function NoteList({ notes, onEdit, onDelete }) {
  return (
    <section className="notes-section">
      <h2>Your Notes</h2>

      {notes.length === 0 ? (
        <p className="no-notes">
          No notes found.
        </p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default NoteList;