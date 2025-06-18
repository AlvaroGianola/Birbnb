import './AlojPreviewCaracteristicas.css'

const AlojPreviewCaracteristicas = ({ caracteristicas }) => {
  return (
    <div className="list-caracteristicas">
      {caracteristicas?.map((caracteristica, index) => (
        <div key={index} className="caracteristica-item">
          {caracteristica.nombre}
        </div>
        ))}
    </div>
  );
};

export default AlojPreviewCaracteristicas;
