export default function CampoNumero({ id, nome, titulo, valor, onChange, unidade, prefixo = false, obrigatorio = false, min = '0', max, step = 'any', inputMode = 'decimal' }) {
  return (
    <div className="field">
      <label htmlFor={id}>{titulo} {obrigatorio && <span className="required">*</span>}</label>
      <div className={`input-wrap${prefixo ? ' prefix' : ''}`}>
        {prefixo && <span className="input-unit" aria-hidden="true">{unidade}</span>}
        <input
          id={id} name={nome} type="number" inputMode={inputMode}
          min={min} max={max} step={step} value={valor}
          required={obrigatorio} onChange={onChange}
        />
        {!prefixo && <span className="input-unit" aria-hidden="true">{unidade}</span>}
      </div>
    </div>
  );
}
