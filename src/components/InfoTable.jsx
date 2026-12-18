import { C } from "../config/constants";

// Read-only data table shown above a question.
export function InfoTable({ caption, headers, rows, color = C.pri }) {
  return (
    <div style={{ margin: "0 0 18px", overflowX: "auto" }}>
      {caption && <div style={{ fontSize: 15, fontWeight: 700, color: C.txt, marginBottom: 6 }}>{caption}</div>}
      <table style={{ borderCollapse: "collapse", fontSize: 17, minWidth: 260 }}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} style={{ padding: "8px 16px", background: color, color: "#fff", border: `1px solid ${C.bdr}`, textAlign: "center" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} style={{ background: ri % 2 ? "#f8fafc" : "#fff" }}>
              {r.map((cell, ci) => (
                <td key={ci} style={{ padding: "8px 16px", border: `1px solid ${C.bdr}`, textAlign: "center", fontWeight: ci === 0 ? 700 : 400 }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
