import { NpcSheetEditor } from "./npc-sheet-editor.jsx";

export function GeneratedNpcCard({
  draft,
  onFieldChange,
  onSave,
  saving,
  relationDrafts,
  onRelationChange,
  existingNpcs,
}) {
  if (!draft) {
    return (
      <div className="empty-state">
        <p className="section-kicker">Brasa esperando forma</p>
        <h3>Seu proximo NPC aparece aqui.</h3>
        <p>
          Ajuste o setting, conjure uma ideia e edite a ficha antes de salvar.
        </p>
      </div>
    );
  }

  return (
    <NpcSheetEditor
      draft={draft}
      onFieldChange={onFieldChange}
      title={draft.name || "NPC em edicao"}
      kicker="Resultado da Forja"
      subtitle={`${draft.race} - ${draft.profession} - ${draft.storyRole}`}
      actions={
        <button className="primary-button" onClick={onSave} disabled={saving}>
          {saving ? "Salvando..." : "Salvar no grimorio"}
        </button>
      }
      editActions={
        <button className="primary-button" onClick={onSave} disabled={saving}>
          {saving ? "Salvando..." : "Salvar no grimorio"}
        </button>
      }
      showIntrigue={existingNpcs.length > 0}
      relationDrafts={relationDrafts}
      onRelationChange={onRelationChange}
      existingNpcs={existingNpcs}
      defaultEditing={false}
    />
  );
}
