import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  createDraftFromStoredNpc,
  serializeDraftForSave,
} from "../lib/npc-sheet.js";
import { NpcSheetEditor } from "./npc-sheet-editor.jsx";

function SummaryCard({ npc, summary, onOpen }) {
  return (
    <button className="library-summary-card" type="button" onClick={onOpen}>
      <p className="section-kicker">Arquivo</p>
      <h3>{npc.name}</h3>
      <p className="muted-line">
        {npc.race} - {npc.profession}
      </p>
      <p className="library-summary-text">{summary}</p>
      <div className="coin-row">
        <span>{npc.gold} po</span>
        <span>{npc.silver} pp</span>
        <span>{npc.copper} pc</span>
      </div>
    </button>
  );
}

export function NpcLibrary({
  npcs,
  onDeleteNpc,
  onDeleteAll,
  onUpdateNpc,
  deletingId,
  deletingAll,
  savingNpcId,
}) {
  const [drafts, setDrafts] = useState({});
  const [selectedNpcId, setSelectedNpcId] = useState("");

  useEffect(() => {
    setDrafts(
      Object.fromEntries(npcs.map((npc) => [npc.id, createDraftFromStoredNpc(npc)])),
    );
  }, [npcs]);

  const selectedNpc = useMemo(
    () => npcs.find((npc) => npc.id === selectedNpcId) || null,
    [npcs, selectedNpcId],
  );

  const selectedDraft = selectedNpc ? drafts[selectedNpc.id] : null;

  function handleFieldChange(id, field, value) {
    setDrafts((current) => ({
      ...current,
      [id]: {
        ...current[id],
        [field]: value,
      },
    }));
  }

  return (
    <div className="library">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Grimorio vivo</p>
          <h2>NPCs salvos</h2>
        </div>
        <button
          className="ghost-button danger-button"
          onClick={onDeleteAll}
          disabled={deletingAll || !npcs.length}
        >
          {deletingAll ? "Apagando..." : "Apagar todos"}
        </button>
      </div>
      <p className="muted-line">{npcs.length} personagens registrados</p>

      <div className="library-grid">
        {npcs.map((npc) => {
          const draft = drafts[npc.id];

          if (!draft) {
            return null;
          }

          return (
            <SummaryCard
              key={npc.id}
              npc={npc}
              summary={draft.summary || draft.personality}
              onOpen={() => setSelectedNpcId(npc.id)}
            />
          );
        })}
      </div>

      {selectedNpc && selectedDraft
        ? createPortal(
            <div
              className="modal-backdrop"
              role="presentation"
              onClick={() => setSelectedNpcId("")}
            >
              <div
                className="modal-panel"
                role="dialog"
                aria-modal="true"
                aria-label={`Ficha de ${selectedDraft.name}`}
                onClick={(event) => event.stopPropagation()}
              >
                <NpcSheetEditor
                  draft={selectedDraft}
                  onFieldChange={(field, value) =>
                    handleFieldChange(selectedNpc.id, field, value)
                  }
                  title={selectedDraft.name || "NPC salvo"}
                  kicker="Arquivo"
                  subtitle={`${selectedDraft.race} - ${selectedDraft.profession} - ${selectedDraft.storyRole}`}
                  actions={
                    <>
                      <button
                        className="ghost-button"
                        onClick={() =>
                          onUpdateNpc(selectedNpc.id, serializeDraftForSave(selectedDraft))
                        }
                        disabled={savingNpcId === selectedNpc.id}
                      >
                        {savingNpcId === selectedNpc.id ? "Salvando..." : "Salvar edicao"}
                      </button>
                      <button
                        className="ghost-button danger-button"
                        onClick={() => {
                          onDeleteNpc(selectedNpc.id);
                          setSelectedNpcId("");
                        }}
                        disabled={deletingId === selectedNpc.id}
                      >
                        {deletingId === selectedNpc.id ? "Apagando..." : "Apagar"}
                      </button>
                      <button
                        className="ghost-button"
                        onClick={() => setSelectedNpcId("")}
                      >
                        Fechar
                      </button>
                    </>
                  }
                  editActions={
                    <>
                      <button
                        className="ghost-button"
                        onClick={() =>
                          onUpdateNpc(selectedNpc.id, serializeDraftForSave(selectedDraft))
                        }
                        disabled={savingNpcId === selectedNpc.id}
                      >
                        {savingNpcId === selectedNpc.id ? "Salvando..." : "Salvar edicao"}
                      </button>
                      <button
                        className="ghost-button danger-button"
                        onClick={() => {
                          onDeleteNpc(selectedNpc.id);
                          setSelectedNpcId("");
                        }}
                        disabled={deletingId === selectedNpc.id}
                      >
                        {deletingId === selectedNpc.id ? "Apagando..." : "Apagar"}
                      </button>
                      <button
                        className="ghost-button"
                        onClick={() => setSelectedNpcId("")}
                      >
                        Fechar
                      </button>
                    </>
                  }
                  showIntrigue={
                    (selectedNpc.outgoingRelations || []).length > 0 ||
                    (selectedNpc.incomingRelations || []).length > 0
                  }
                  relationDrafts={[]}
                  onRelationChange={() => {}}
                  existingNpcs={[]}
                  defaultEditing={false}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
