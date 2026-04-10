import "../service/service.css";

function Services(props) {
    return <>
      <section className="boxs">

        <div className="card">
            <img src={props.image} alt="" />
            <h3>{props.title}</h3>
            <p>{props.descrip}</p>
        </div>
      </section>

      
    </>

  
  
}

export default Services;