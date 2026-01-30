import style from './style.css';
const Matiere = ({cours}) => {
  return (
    <section>
        <h1>RHDP</h1> 
      <ol>
        {cours.map((item) => (
          <li key={Math.random() * 5}>{item}</li>
        ))}
      </ol>
    </section>
  );
};

export default Matiere;