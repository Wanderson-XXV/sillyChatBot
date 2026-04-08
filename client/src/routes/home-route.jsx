import { useEffect, useState } from "react";
import { AppShell } from "../components/app-shell.jsx";
import {
  defaultGeneratorValues,
  GeneratorForm,
} from "../components/generator-form.jsx";
import { GeneratedNpcCard } from "../components/generated-npc-card.jsx";
import { NpcLibrary } from "../components/npc-library.jsx";
import { UploadPanel } from "../components/upload-panel.jsx";
import {
  createDraftFromGeneratedNpc,
  serializeDraftForSave,
} from "../lib/npc-sheet.js";

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "Falha na requisicao.");
  }

  return payload;
}

export function HomeRoute() {
  const [formValues, setFormValues] = useState(defaultGeneratorValues);
  const [generatedDraft, setGeneratedDraft] = useState(null);
  const [npcs, setNpcs] = useState([]);
  const [uploads, setUploads] = useState([]);
  const [relationDrafts, setRelationDrafts] = useState([
    { targetNpcId: "", type: "", description: "" },
    { targetNpcId: "", type: "", description: "" },
  ]);
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [deletingAll, setDeletingAll] = useState(false);
  const [savingNpcId, setSavingNpcId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadNpcs();
  }, []);

  async function loadNpcs() {
    try {
      const payload = await requestJson("/api/npcs");
      setNpcs(payload.npcs);
    } catch (loadError) {
      setError(loadError.message);
    }
  }

  function handleChange(field, value) {
    setFormValues((current) => ({ ...current, [field]: value }));
  }

  function handleRelationChange(index, field, value) {
    setRelationDrafts((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    );
  }

  async function handleGenerate(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSuccess("");

    try {
      const payload = await requestJson("/api/generate", {
        method: "POST",
        body: JSON.stringify(formValues),
      });

      setGeneratedDraft(
        createDraftFromGeneratedNpc(payload.npc, {
          settingSummary: formValues.settingSummary,
          promptNotes: formValues.promptNotes,
        }),
      );
      setSuccess("NPC gerado com sucesso. Revise e salve quando quiser.");
    } catch (generationError) {
      setError(generationError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleSave() {
    if (!generatedDraft) {
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const npcPayload = serializeDraftForSave(generatedDraft);

      await requestJson("/api/npcs", {
        method: "POST",
        body: JSON.stringify({
          npc: npcPayload,
          relationDrafts,
        }),
      });

      setSuccess("NPC salvo no grimorio.");
      setGeneratedDraft(null);
      setRelationDrafts([
        { targetNpcId: "", type: "", description: "" },
        { targetNpcId: "", type: "", description: "" },
      ]);
      await loadNpcs();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleUpload(file) {
    if (!file) {
      return;
    }

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Falha ao enviar arquivo.");
      }

      setUploads((current) => [payload.upload, ...current]);
      setSuccess("Upload recebido. Ja podemos usar isso em retratos futuramente.");
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleDeleteNpc(id) {
    setDeletingId(id);
    setError("");
    setSuccess("");

    try {
      await requestJson(`/api/npcs/${id}`, {
        method: "DELETE",
      });

      setSuccess("NPC apagado do grimorio.");
      await loadNpcs();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingId("");
    }
  }

  async function handleDeleteAll() {
    setDeletingAll(true);
    setError("");
    setSuccess("");

    try {
      await requestJson("/api/npcs", {
        method: "DELETE",
      });

      setSuccess("Todos os NPCs foram apagados.");
      await loadNpcs();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingAll(false);
    }
  }

  async function handleUpdateNpc(id, npc) {
    setSavingNpcId(id);
    setError("");
    setSuccess("");

    try {
      await requestJson(`/api/npcs/${id}`, {
        method: "PUT",
        body: JSON.stringify({ npc }),
      });

      setSuccess("NPC atualizado com sucesso.");
      await loadNpcs();
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setSavingNpcId("");
    }
  }

  return (
    <AppShell
      sidebar={
        <>
          <UploadPanel
            uploads={uploads}
            onUpload={handleUpload}
            uploading={uploading}
          />
          <NpcLibrary
            npcs={npcs}
            onDeleteNpc={handleDeleteNpc}
            onDeleteAll={handleDeleteAll}
            onUpdateNpc={handleUpdateNpc}
            deletingId={deletingId}
            deletingAll={deletingAll}
            savingNpcId={savingNpcId}
          />
        </>
      }
    >
      <div className="stack">
        <GeneratorForm
          values={formValues}
          onChange={handleChange}
          onSubmit={handleGenerate}
          busy={busy}
          onReset={() => setFormValues(defaultGeneratorValues)}
        />

        {error ? <div className="banner banner-error">{error}</div> : null}
        {success ? <div className="banner banner-success">{success}</div> : null}

        <GeneratedNpcCard
          draft={generatedDraft}
          onFieldChange={(field, value) =>
            setGeneratedDraft((current) => ({ ...current, [field]: value }))
          }
          onSave={handleSave}
          saving={saving}
          relationDrafts={relationDrafts}
          onRelationChange={handleRelationChange}
          existingNpcs={npcs}
        />
      </div>
    </AppShell>
  );
}
