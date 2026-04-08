import { useState } from "react";

function splitItems(value) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function ReadField({ label, value, className = "" }) {
  return (
    <div className={`sheet-read-field ${className}`.trim()}>
      <span>{label}</span>
      <p>{value || "—"}</p>
    </div>
  );
}

function EditField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
  type = "text",
  min,
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {multiline ? (
        <textarea rows={rows} value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input type={type} min={min} value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function TopicGroup({ title, items, tone = "default" }) {
  if (!items.length) {
    return null;
  }

  return (
    <div className={`topic-group topic-${tone}`}>
      <h4>{title}</h4>
      <div className="topic-pills">
        {items.map((item) => (
          <span key={item} className="topic-pill">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function TopicEditor({ label, value, onChange }) {
  const items = splitItems(value);

  return (
    <div className="topic-editor">
      <EditField label={label} value={value} onChange={onChange} multiline rows={4} />
      {items.length ? (
        <div className="topic-preview">
          {items.map((item) => (
            <span key={item} className="topic-pill">
              {item}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function StatusDisplay({ draft }) {
  const stats = [
    ["FOR", draft.strength],
    ["DES", draft.dexterity],
    ["CON", draft.constitution],
    ["INT", draft.intelligence],
    ["SAB", draft.wisdom],
    ["CAR", draft.charisma],
  ];

  return (
    <div className="sheet-status-panel">
      <div className="sheet-status-main">
        <div className="sheet-ability-grid">
          {stats.map(([label, value]) => (
            <div className="stat-chip" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="hp-panel hp-display">
        <span>HP</span>
        <strong>{draft.hitPoints}</strong>
      </div>
    </div>
  );
}

function StatusEditor({ draft, onFieldChange }) {
  const stats = [
    ["FOR", "strength"],
    ["DES", "dexterity"],
    ["CON", "constitution"],
    ["INT", "intelligence"],
    ["SAB", "wisdom"],
    ["CAR", "charisma"],
  ];

  return (
    <div className="sheet-status-panel">
      <div className="sheet-status-main">
        <div className="sheet-ability-grid">
          {stats.map(([label, field]) => (
            <EditField
              key={field}
              label={label}
              value={draft[field]}
              onChange={(value) => onFieldChange(field, value)}
              type="number"
              min={1}
            />
          ))}
        </div>
      </div>
      <div className="hp-panel">
        <EditField
          label="HP"
          value={draft.hitPoints}
          onChange={(value) => onFieldChange("hitPoints", value)}
          type="number"
          min={1}
        />
      </div>
    </div>
  );
}

function WealthBag({ draft, onFieldChange, editing }) {
  const coins = [
    ["PO", draft.gold, "gold"],
    ["PP", draft.silver, "silver"],
    ["PC", draft.copper, "copper"],
  ];

  return (
    <div className="wealth-bag">
      <div className="wealth-bag-header">
        <p className="section-kicker">Bolsa</p>
        <h3>Riqueza</h3>
      </div>
      <div className="wealth-grid">
        {coins.map(([label, value, field]) =>
          editing ? (
            <EditField
              key={field}
              label={label}
              value={value}
              onChange={(nextValue) => onFieldChange(field, nextValue)}
              type="number"
              min={0}
            />
          ) : (
            <div className={`coin-pocket coin-${field}`} key={field}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export function NpcSheetEditor({
  draft,
  onFieldChange,
  title,
  kicker,
  subtitle,
  actions,
  editActions,
  showIntrigue,
  relationDrafts = [],
  onRelationChange,
  existingNpcs = [],
  defaultEditing = false,
}) {
  const [isEditing, setIsEditing] = useState(defaultEditing);

  const interestItems = splitItems(draft.interestsText);
  const bondItems = splitItems(draft.bondsText);
  const flawItems = splitItems(draft.flawsText);
  const conflictItems = splitItems(draft.conflictsText);
  const locationItems = splitItems(draft.locationsText);
  const secretItems = splitItems(draft.secretsText);
  const mannerismItems = splitItems(draft.mannerismsText);
  const relationshipHookItems = splitItems(draft.relationshipHooksText);

  return (
    <div className="npc-sheet">
      <div className="npc-sheet-header">
        <div>
          <p className="section-kicker">{kicker}</p>
          <h2>{title}</h2>
          {subtitle ? <p className="muted-line">{subtitle}</p> : null}
        </div>
        <div className="sheet-actions">
          {isEditing ? editActions : actions}
          <button
            type="button"
            className="ghost-button"
            onClick={() => setIsEditing((current) => !current)}
          >
            {isEditing ? "Fechar edicao" : "Editar ficha"}
          </button>
        </div>
      </div>

      {isEditing ? (
        <>
          <div className="sheet-section">
            <EditField label="Nome" value={draft.name} onChange={(value) => onFieldChange("name", value)} />
            <EditField label="Titulo" value={draft.title} onChange={(value) => onFieldChange("title", value)} />
            <EditField label="Raca" value={draft.race} onChange={(value) => onFieldChange("race", value)} />
            <EditField label="Profissao" value={draft.profession} onChange={(value) => onFieldChange("profession", value)} />
            <EditField label="Papel na historia" value={draft.storyRole} onChange={(value) => onFieldChange("storyRole", value)} />
            <EditField label="Vibe" value={draft.vibe} onChange={(value) => onFieldChange("vibe", value)} />
            <label className="field">
              <span>Ordem</span>
              <select
                value={draft.alignmentOrder}
                onChange={(event) => onFieldChange("alignmentOrder", event.target.value)}
              >
                <option value="lawful">Ordeiro</option>
                <option value="neutral">Neutro</option>
                <option value="chaotic">Caotico</option>
              </select>
            </label>
            <label className="field">
              <span>Moralidade</span>
              <select
                value={draft.alignmentMoral}
                onChange={(event) => onFieldChange("alignmentMoral", event.target.value)}
              >
                <option value="good">Bondoso</option>
                <option value="neutral">Neutro</option>
                <option value="evil">Maligno</option>
              </select>
            </label>
          </div>

          <div className="sheet-section">
            <EditField
              label="Resumo"
              value={draft.summary}
              onChange={(value) => onFieldChange("summary", value)}
              multiline
              rows={3}
            />
          </div>

          <div className="sheet-section">
            <EditField label="Idade" value={draft.age} onChange={(value) => onFieldChange("age", value)} />
            <EditField
              label="Expressao de genero"
              value={draft.genderExpression}
              onChange={(value) => onFieldChange("genderExpression", value)}
            />
            <EditField label="Pronomes" value={draft.pronouns} onChange={(value) => onFieldChange("pronouns", value)} />
          </div>

          <div className="sheet-section single-column">
            <EditField
              label="Aparencia"
              value={draft.appearance}
              onChange={(value) => onFieldChange("appearance", value)}
              multiline
              rows={4}
            />
            <EditField
              label="Vestes e equipamento"
              value={draft.clothing}
              onChange={(value) => onFieldChange("clothing", value)}
              multiline
              rows={4}
            />
            <EditField
              label="Personalidade"
              value={draft.personality}
              onChange={(value) => onFieldChange("personality", value)}
              multiline
              rows={4}
            />
            <EditField
              label="Historia"
              value={draft.backstory}
              onChange={(value) => onFieldChange("backstory", value)}
              multiline
              rows={4}
            />
            <EditField
              label="Ascendencia e notas de raca"
              value={draft.ancestryNotes}
              onChange={(value) => onFieldChange("ancestryNotes", value)}
              multiline
              rows={3}
            />
          </div>

          <div className="sheet-section single-column">
            <TopicEditor
              label="Interesses e vinculos importantes"
              value={draft.interestsText}
              onChange={(value) => onFieldChange("interestsText", value)}
            />
            <TopicEditor label="Vinculos" value={draft.bondsText} onChange={(value) => onFieldChange("bondsText", value)} />
            <TopicEditor label="Falhas" value={draft.flawsText} onChange={(value) => onFieldChange("flawsText", value)} />
            <TopicEditor
              label="Conflitos"
              value={draft.conflictsText}
              onChange={(value) => onFieldChange("conflictsText", value)}
            />
            <TopicEditor label="Locais" value={draft.locationsText} onChange={(value) => onFieldChange("locationsText", value)} />
            <TopicEditor label="Segredos" value={draft.secretsText} onChange={(value) => onFieldChange("secretsText", value)} />
            <TopicEditor
              label="Ganchos de relacao"
              value={draft.relationshipHooksText}
              onChange={(value) => onFieldChange("relationshipHooksText", value)}
            />
            <TopicEditor
              label="Maneirismos"
              value={draft.mannerismsText}
              onChange={(value) => onFieldChange("mannerismsText", value)}
            />
          </div>

          <StatusEditor draft={draft} onFieldChange={onFieldChange} />
          <WealthBag draft={draft} onFieldChange={onFieldChange} editing />

          {showIntrigue ? (
            <div className="info-block">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">Rede de intrigas</p>
                  <h3>Conectar com NPCs existentes</h3>
                </div>
              </div>
              {relationDrafts.map((draftRelation, index) => (
                <div className="relation-row" key={`${index}-${draftRelation.targetNpcId || "new"}`}>
                  <select
                    value={draftRelation.targetNpcId}
                    onChange={(event) =>
                      onRelationChange(index, "targetNpcId", event.target.value)
                    }
                  >
                    <option value="">Sem relacao</option>
                    {existingNpcs.map((existingNpc) => (
                      <option key={existingNpc.id} value={existingNpc.id}>
                        {existingNpc.name} - {existingNpc.profession}
                      </option>
                    ))}
                  </select>
                  <input
                    value={draftRelation.type}
                    onChange={(event) => onRelationChange(index, "type", event.target.value)}
                    placeholder="Ex.: aliado, rival, devedor"
                  />
                  <input
                    value={draftRelation.description}
                    onChange={(event) =>
                      onRelationChange(index, "description", event.target.value)
                    }
                    placeholder="Descricao curta da relacao"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </>
      ) : (
        <>
          <div className="sheet-overview">
            <ReadField label="Resumo" value={draft.summary} className="wide" />
            <ReadField label="Raca" value={draft.race} />
            <ReadField label="Profissao" value={draft.profession} />
            <ReadField label="Papel" value={draft.storyRole} />
            <ReadField label="Vibe" value={draft.vibe} />
            <ReadField
              label="Alinhamento"
              value={`${draft.alignmentOrder} / ${draft.alignmentMoral}`}
            />
            <ReadField label="Idade" value={draft.age} />
            <ReadField label="Pronomes" value={draft.pronouns} />
          </div>

          <div className="sheet-reading-grid">
            <div className="lore-panel">
              <h3>Presenca</h3>
              <p>{draft.appearance}</p>
            </div>
            <div className="lore-panel">
              <h3>Vestes</h3>
              <p>{draft.clothing}</p>
            </div>
            <div className="lore-panel">
              <h3>Personalidade</h3>
              <p>{draft.personality}</p>
            </div>
            <div className="lore-panel">
              <h3>Historia</h3>
              <p>{draft.backstory}</p>
            </div>
          </div>

          <div className="topic-layout">
            <TopicGroup title="Interesses e vinculos importantes" items={interestItems} tone="gold" />
            <TopicGroup title="Vinculos" items={bondItems} tone="emerald" />
            <TopicGroup title="Falhas" items={flawItems} tone="crimson" />
            <TopicGroup title="Conflitos" items={conflictItems} tone="crimson" />
            <TopicGroup title="Locais" items={locationItems} tone="stone" />
            <TopicGroup title="Segredos" items={secretItems} tone="violet" />
            <TopicGroup title="Maneirismos" items={mannerismItems} tone="stone" />
            <TopicGroup
              title="Ganchos de relacao"
              items={relationshipHookItems}
              tone="emerald"
            />
          </div>

          <div className="sheet-reading-grid">
            <div className="lore-panel">
              <h3>Ascendencia</h3>
              <p>{draft.ancestryNotes || "Sem notas adicionais."}</p>
            </div>
            <div className="lore-panel">
              <h3>Identidade</h3>
              <p>
                {draft.genderExpression || "Nao definida"}
                {" • "}
                {draft.pronouns || "Sem pronomes"}
              </p>
            </div>
          </div>

          <StatusDisplay draft={draft} />
          <WealthBag draft={draft} onFieldChange={onFieldChange} editing={false} />
        </>
      )}
    </div>
  );
}
