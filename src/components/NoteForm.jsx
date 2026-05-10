export default function NoteForm({
  form,
  isEditing,
  onCancel,
  onChange,
  onSubmit,
}) {
  function updateField(field, value) {
    onChange({
      ...form,
      [field]: value,
    });
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Judul"
        value={form.title}
        onChange={(event) => updateField("title", event.target.value)}
      />
      <textarea
        placeholder="Buat catatan..."
        rows="3"
        value={form.content}
        onChange={(event) => updateField("content", event.target.value)}
      />
      <div className="form-buttons">
        {isEditing ? (
          <button type="button" className="batal" onClick={onCancel}>
            Batal
          </button>
        ) : null}
        <button type="submit" id="btn-simpan">
          {isEditing ? "Update" : "Simpan"}
        </button>
      </div>
    </form>
  );
}
