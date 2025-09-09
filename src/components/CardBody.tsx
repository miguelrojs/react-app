interface CarBodyProps {
  title: string;
  text: string;
}

export function CardBody({ title, text }: CarBodyProps) {
  return (
    <>
      <h5 className="card-title">{title}</h5>
      <p className="card-text">{text}</p>
      {/* Si necesitas botones o links, puedes añadirlos aquí */}
    </>
  );
}
