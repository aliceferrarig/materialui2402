import React from "react";

function ExemploUseState() {
  const [numero, setNumero] = React.useState(0);

  function aumentar() {
    setNumero(numero + 1);
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
      }}
    >
      <div
        style={{
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          textAlign: "center",
          background: "linear-gradient(135deg, #ffffff 0%, #ffe5f3 100%)",
          width: "300px",
        }}
      >
        <h1
          style={{
            marginBottom: "20px",
            color: "#3f3f3f",
          }}
        >
          O número é: {numero}
        </h1>

        <button
          onClick={aumentar}
          style={{
            padding: "12px 20px",
            borderRadius: "10px",
            border: "none",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            backgroundColor: "#ffb5da",
            color: "#1d1d1d",
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#ff6fc3")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#ffb5da")}
        >
          Aumentar Número
        </button>
      </div>
    </div>
  );
}

export default ExemploUseState;
