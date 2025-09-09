import { CardBody } from "./CardBody";

function Card() {
  return (
    <div
      className="card shadow"
      style={{
        width: "350px",
        borderRadius: "12px",
        overflow: "hidden"
      }}
    >
      {/* Imagen opcional */}
      <img
        src="./OIP.png"
        className="card-img-top"
        alt="Imagen de ejemplo"
      />

      {/* Contenido del body */}
      <div className="card-body">
        <CardBody
          title="Hola Mundo"
          text="Estamos dentro del Card Body"
        />
      </div>
    </div>
  );
}

export default Card;
