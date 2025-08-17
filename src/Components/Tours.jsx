import Tour from "./Tour"

const Tours = ({data,removeCard}) => {
console.log(data);
  return (
    
        <section className="flex-container">
            {data.map((obj)=>{
                return <Tour {...obj} removeCard={removeCard} key={obj.id} />
            })}
        </section>
    
  )
}
export default Tours