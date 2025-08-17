import { useState } from "react";

const Tour = ({id,image,name,price,info,removeCard}) => {
    const [open, setOpen] = useState(false);
  return (
    <div className="card">
      <div className="img-contain">
        <img src={image} alt={name} />
        <span>${price}</span>
      </div>

      <h3>{name}</h3>
      <div className={`tour-info-wrapper ${open ? "open" : ""}`}>
        <p className="tour-info">{info}</p>
      </div>
      <button
        type="button"
        className={`toggle-info ${open ? "open" : ""}`}
        onClick={() => setOpen((s) => !s)}
      >
        <span className="label">{open ? "Read less" : "Read more"}</span>
        <span className="icon" aria-hidden="true">
          {open ? "✕" : "+"}
        </span>
      </button>
      <button className='not-interested' onClick={()=>{removeCard(id)}}>Not Interested</button>
    </div>
  );
}
export default Tour