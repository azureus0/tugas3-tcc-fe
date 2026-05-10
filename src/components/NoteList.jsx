import NoteCard from "./NoteCard.jsx";

export default function NoteList({ loading, notes, onDelete, onEdit }) {
  if (loading) {
    return (
      <div id="notes-container">
        <p className="loading">Memuat catatan...</p>
      </div>
    );
  }

  if (!notes.length) {
    return (
      <div id="notes-container">
        <p className="kosong">Belum ada catatan.</p>
      </div>
    );
  }

  return (
    <div id="notes-container">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
