import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import NoteForm from "./components/NoteForm.jsx";
import NoteList from "./components/NoteList.jsx";
import { createNote, deleteNote, getNotes, updateNote } from "./services/api.js";

const emptyForm = {
  id: "",
  title: "",
  content: "",
};

export default function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isEditing = Boolean(form.id);

  async function loadNotes() {
    try {
      setLoading(true);
      setError("");
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      setError("Judul dan isi catatan wajib diisi.");
      return;
    }

    try {
      setError("");
      const payload = {
        title: form.title.trim(),
        content: form.content.trim(),
      };

      if (isEditing) {
        await updateNote(form.id, payload);
      } else {
        await createNote(payload);
      }

      setForm(emptyForm);
      await loadNotes();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm("Hapus catatan ini?");

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      await deleteNote(id);
      await loadNotes();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(note) {
    setForm({
      id: note.id,
      title: note.title,
      content: note.content,
    });
  }

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <>
      <Header />
      <main className="container">
        <NoteForm
          form={form}
          isEditing={isEditing}
          onCancel={() => setForm(emptyForm)}
          onChange={setForm}
          onSubmit={handleSubmit}
        />

        <p className="section-label">Catatan</p>

        {error ? <p className="message-error">{error}</p> : null}

        <NoteList
          loading={loading}
          notes={notes}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </main>
    </>
  );
}
