export default function NoteCard({ note, onDelete, onEdit }) {
  return (
    <article className="note-card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <span className="note-meta">{formatDate(note.tanggalDibuat)}</span>
      <div className="note-actions">
        <button type="button" className="btn-edit" onClick={() => onEdit(note)}>
          Edit
        </button>
        <button
          type="button"
          className="btn-hapus"
          onClick={() => onDelete(note.id)}
        >
          Hapus
        </button>
      </div>
    </article>
  );
}

function formatDate(value) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
