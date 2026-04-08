const professions = [
  "Taverneiro",
  "Mercador arcano",
  "Guarda veterano",
  "Sacerdotisa errante",
  "Cacador de monstros",
  "Escriba real",
  "Curandeira de vila",
  "Bardo decadente",
];

const roles = [
  "Aliado improvavel",
  "Antagonista social",
  "Contato recorrente",
  "Mentor quebrado",
  "Vitima central",
  "Guardiao de segredo",
  "Patrono suspeito",
];

const vibes = [
  "Melancolico e elegante",
  "Solar e cativante",
  "Rude mas leal",
  "Misterioso e ritualistico",
  "Perigoso e sedutor",
  "Nervoso e genial",
];

export const defaultGeneratorValues = {
  settingSummary:
    "Uma cidade-fronteira de fantasia onde comercio, ruinas antigas e politica religiosa se chocam diariamente.",
  profession: "Taverneiro",
  storyRole: "Contato recorrente",
  vibe: "Melancolico e elegante",
  alignmentOrder: "neutral",
  alignmentMoral: "good",
  promptNotes:
    "Quero um NPC que renda cenas fortes de roleplay e tenha pelo menos um conflito que possa crescer em arco.",
};

function SelectWithCustom({
  label,
  value,
  onChange,
  options,
  placeholder,
}) {
  const isCustom = value && !options.includes(value);

  return (
    <div className="select-with-custom">
      <label className="field">
        <span>{label}</span>
        <select
          value={isCustom ? "__custom__" : value}
          onChange={(event) => {
            const nextValue = event.target.value;
            onChange(nextValue === "__custom__" ? "" : nextValue);
          }}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
          <option value="__custom__">Personalizado</option>
        </select>
      </label>

      <label className="field custom-field">
        <span>Ou escreva manualmente</span>
        <input
          value={isCustom ? value : ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      </label>
    </div>
  );
}

export function GeneratorForm({
  values,
  onChange,
  onSubmit,
  busy,
  onReset,
}) {
  return (
    <form className="generator-form" onSubmit={onSubmit}>
      <div className="section-heading generator-heading">
        <div>
          <p className="section-kicker">Caldeirao de Ideias</p>
          <h2>Direcione a forja</h2>
        </div>
        <button type="button" className="ghost-button" onClick={onReset}>
          Restaurar defaults
        </button>
      </div>

      <label className="field field-full">
        <span>Setting</span>
        <textarea
          rows="4"
          value={values.settingSummary}
          onChange={(event) => onChange("settingSummary", event.target.value)}
          placeholder="Descreva o clima da campanha, faccoes, perigos e temas."
        />
      </label>

      <SelectWithCustom
        label="Profissao"
        value={values.profession}
        onChange={(value) => onChange("profession", value)}
        options={professions}
        placeholder="Ex.: cartografa amaldiçoada"
      />

      <SelectWithCustom
        label="Papel na historia"
        value={values.storyRole}
        onChange={(value) => onChange("storyRole", value)}
        options={roles}
        placeholder="Ex.: rival, patrono, testemunha"
      />

      <SelectWithCustom
        label="Vibe"
        value={values.vibe}
        onChange={(value) => onChange("vibe", value)}
        options={vibes}
        placeholder="Ex.: austero e gentil"
      />

      <label className="field">
        <span>Ordem</span>
        <select
          value={values.alignmentOrder}
          onChange={(event) => onChange("alignmentOrder", event.target.value)}
        >
          <option value="lawful">Ordeiro</option>
          <option value="neutral">Neutro</option>
          <option value="chaotic">Caotico</option>
        </select>
      </label>

      <label className="field">
        <span>Moralidade</span>
        <select
          value={values.alignmentMoral}
          onChange={(event) => onChange("alignmentMoral", event.target.value)}
        >
          <option value="good">Bondoso</option>
          <option value="neutral">Neutro</option>
          <option value="evil">Maligno</option>
        </select>
      </label>

      <label className="field field-full">
        <span>Detalhes extras do mestre</span>
        <textarea
          rows="5"
          value={values.promptNotes}
          onChange={(event) => onChange("promptNotes", event.target.value)}
          placeholder="Pedido livre para tom, traumas, simbolos, aparencia ou eventos."
        />
      </label>

      <button className="primary-button" type="submit" disabled={busy}>
        {busy ? "Conjurando NPC..." : "Gerar NPC"}
      </button>
    </form>
  );
}
