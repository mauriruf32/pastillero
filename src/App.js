import { useState } from "react";

function App() {
  const [days, setDays] = useState(0);
  const [medicines, setMedicines] = useState([
    { id: 1, name: "Pimoden", perDay: 2, perTablet: 10 },
    { id: 2, name: "Tonipet", perDay: 2, perTablet: 7 },
    { id: 3, name: "Cartílago Jr", perDay: 1.25, perTablet: 8 },
  ]);

  const [newMed, setNewMed] = useState({ name: "", perDay: "", perTablet: "" });

  // Agregar medicamento
  const addMedicine = () => {
    if (!newMed.name || !newMed.perDay || !newMed.perTablet) return;
    setMedicines([
      ...medicines,
      {
        id: Date.now(),
        name: newMed.name,
        perDay: parseFloat(newMed.perDay),
        perTablet: parseInt(newMed.perTablet),
      },
    ]);
    setNewMed({ name: "", perDay: "", perTablet: "" });
  };

  // Eliminar medicamento
  const deleteMedicine = (id) => {
    setMedicines(medicines.filter((med) => med.id !== id));
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20, maxWidth: 600, margin: "auto" }}>
      <h1>🐶 Calculadora de Pastillas</h1>

      {/* Días */}
      <div style={{ marginBottom: 20 }}>
        <label>
          Días:
          <input
            type="number"
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            style={{ marginLeft: 10, padding: 5 }}
          />
        </label>
      </div>

      {/* Lista de Medicamentos */}
      <h2>Medicamentos</h2>
      <ul>
        {medicines.map((med) => {
          const totalPills = days * med.perDay;
          const totalTablets = med.perTablet
            ? Math.ceil(totalPills / med.perTablet)
            : 0;

          return (
            <li key={med.id} style={{ marginBottom: 15 }}>
              <b>{med.name}</b>  
              <br />
              {med.perDay} pastillas/día →{" "}
              <span style={{ color: "green" }}>
                {totalPills.toFixed(2)} pastillas en {days} días
              </span>
              <br />
              {med.perTablet && (
                <span style={{ color: "blue" }}>
                  Necesitás {totalTablets} tabletas (de {med.perTablet} pastillas cada una)
                </span>
              )}
              <br />
              <button
                onClick={() => deleteMedicine(med.id)}
                style={{
                  marginTop: 5,
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  padding: "2px 8px",
                  cursor: "pointer",
                }}
              >
                X
              </button>
            </li>
          );
        })}
      </ul>

      {/* Agregar nuevo medicamento */}
      <h3>Agregar medicamento</h3>
      <input
        type="text"
        placeholder="Nombre"
        value={newMed.name}
        onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
        style={{ marginRight: 10, padding: 5 }}
      />
      <input
        type="number"
        placeholder="Por día"
        value={newMed.perDay}
        onChange={(e) => setNewMed({ ...newMed, perDay: e.target.value })}
        style={{ marginRight: 10, padding: 5, width: 80 }}
      />
      <input
        type="number"
        placeholder="Por tableta"
        value={newMed.perTablet}
        onChange={(e) => setNewMed({ ...newMed, perTablet: e.target.value })}
        style={{ marginRight: 10, padding: 5, width: 100 }}
      />
      <button
        onClick={addMedicine}
        style={{
          background: "blue",
          color: "white",
          padding: "5px 10px",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        Agregar
      </button>
    </div>
  );
}

export default App;
