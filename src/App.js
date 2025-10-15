import { useState } from "react";

// --- Pure helper functions ---
function add(a, b) { return a + b; }
function sub(a, b) { return a - b; }
function mul(a, b) { return a * b; }
function div(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}
function mod(a, b) {
  if (b === 0) throw new Error("Cannot mod by zero");
  return a % b;
}

// --- Calculator component: receives values via props ---
function Calculator({ a, b }) {
  const [op, setOp] = useState(null); // '+', '-', '*', '/', '%'
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const run = (nextOp) => {
    setOp(nextOp);
    setError("");
    try {
      let r;
      switch (nextOp) {
        case '+': r = add(a, b); break;
        case '-': r = sub(a, b); break;
        case '*': r = mul(a, b); break;
        case '/': r = div(a, b); break;
        case '%': r = mod(a, b); break;
        default: r = null;
      }
      setResult(r);
    } catch (e) {
      setResult(null);
      setError(e.message);
    }
  };

  const isValid = Number.isFinite(a) && Number.isFinite(b);

  return (
    <div style={{
      maxWidth: 720,
      margin: '24px auto',
      border: '2px solid #222',
      borderRadius: 16,
      padding: 20,
      boxShadow: '0 6px 18px rgba(0,0,0,0.06)'
    }}>
      <h2 style={{marginTop: 0, textAlign: 'center'}}>Calculator</h2>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16}}>
        <div style={{border: '1px solid #bbb', borderRadius: 12, padding: 12}}>
          <div style={{fontSize: 12, color: '#666'}}>prop a</div>
          <div style={{fontWeight: 700, fontSize: 18}}>{String(a)}</div>
        </div>
        <div style={{border: '1px solid #bbb', borderRadius: 12, padding: 12}}>
          <div style={{fontSize: 12, color: '#666'}}>prop b</div>
          <div style={{fontWeight: 700, fontSize: 18}}>{String(b)}</div>
        </div>
      </div>

      <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center'}}>
        {['+','-','*','/','%'].map(symbol => (
          <button key={symbol}
            onClick={() => run(symbol)}
            disabled={!isValid}
            style={{
              padding: '10px 16px',
              borderRadius: 12,
              border: '2px solid #222',
              background: op === symbol ? '#111' : '#fff',
              color: op === symbol ? '#fff' : '#111',
              cursor: isValid ? 'pointer' : 'not-allowed',
              minWidth: 64,
              fontWeight: 700
            }}>
            {symbol}
          </button>
        ))}
      </div>

      <div style={{marginTop: 16, borderTop: '1px dashed #aaa', paddingTop: 16}}>
        {!isValid && (
          <div style={{color: '#b91c1c'}}>โปรดใส่ค่า a และ b</div>
        )}
        {error && (
          <div style={{color: '#b91c1c'}}>Error: {error}</div>
        )}
        {isValid && !error && op && (
          <div style={{fontSize: 18}}>
            <strong>Result:</strong> {a} {op} {b} = <strong>{result}</strong>
          </div>
        )}
      </div>

      <details style={{marginTop: 16}}>
        <summary style={{cursor: 'pointer'}}>Show all operations</summary>
        {isValid ? (
          <ul>
            <li>a + b = {add(a,b)}</li>
            <li>a - b = {sub(a,b)}</li>
            <li>a * b = {mul(a,b)}</li>
            <li>a / b = {b === 0 ? '❌ divide by zero' : div(a,b)}</li>
            <li>a % b = {b === 0 ? '❌ mod by zero' : mod(a,b)}</li>
          </ul>
        ) : (
          <div>Props are not valid numbers.</div>
        )}
      </details>
    </div>
  );
}

// --- Demo parent that passes values via props ---
export default function App() {
  const [aInput, setAInput] = useState("12");
  const [bInput, setBInput] = useState("5");

  // Convert to numbers (allow empty -> NaN)
  const a = aInput.trim() === '' ? NaN : Number(aInput);
  const b = bInput.trim() === '' ? NaN : Number(bInput);

  return (
    <div style={{minHeight: '100vh', padding: 24}}>
      <h1 style={{textAlign:'center'}}>Props Calculator</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12,
        maxWidth: 720,
        margin: '0 auto 12px'
      }}>
        <label style={{display: 'grid', gap: 6}}>
          <span>Enter a</span>
          <input value={aInput} onChange={e => setAInput(e.target.value)}
                 placeholder="e.g., 12" inputMode="decimal"
                 style={{padding: 10, borderRadius: 12, border: '1px solid #aaa'}} />
        </label>
        <label style={{display: 'grid', gap: 6}}>
          <span>Enter b</span>
          <input value={bInput} onChange={e => setBInput(e.target.value)}
                 placeholder="e.g., 5" inputMode="decimal"
                 style={{padding: 10, borderRadius: 12, border: '1px solid #aaa'}} />
        </label>
      </div>

      {/* Pass values via props */}
      <Calculator a={a} b={b} />
    </div>
  );
}
