
function App() {
  const bereiche = [
    "Revierkarte",
    "Ansitzeinrichtungen",
    "Ansitzreservierung",
    "Wildkameras",
    "Wetter & Wind",
    "Wildbeobachtungen",
    "Fallenverwaltung",
    "Aufgaben",
  ];

  return (
    <main style={{
      minHeight: "100vh",
      background: "#14251d",
      color: "#f3f5ef",
      padding: "28px 20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{ marginBottom: "35px" }}>
        <div style={{
          color: "#a9bd9e",
          letterSpacing: "3px",
          fontSize: "12px"
        }}>
          WAIDKOMPASS
        </div>
        <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
          Mein Revier
        </h1>
        <p style={{ color: "#bdc9bf" }}>
          Dein Revier. Deine Übersicht.
        </p>
      </header>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "14px"
      }}>
        {bereiche.map((bereich) => (
          <div key={bereich} style={{
            background: "#263c30",
            border: "1px solid #405746",
            borderRadius: "14px",
            padding: "24px 12px",
            minHeight: "75px",
            display: "flex",
            alignItems: "center",
            fontSize: "16px",
            fontWeight: "bold"
          }}>
            {bereich}
          </div>
        ))}
      </section>
    </main>
  );
}

export default App;
