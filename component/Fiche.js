import style from './style.css'
const Fiche = (props) => {
  return (
    <section>
        <h1 style={{
          border: '2px solid black',
          padding: '10px',
          display: 'inline-block',
          fontWeight: 'bold'
        }}
        >Fiche d'inscription</h1>
    


        <p>Nom: {props.Nom}</p>
        <p>Prenom: {props.Prenom}</p>
        <p>Genre: {props.Genre}</p>
        <p>Fonction: {props.Fonction}</p>
        <p>Nationalite: {props.Nationalite}</p>
        <p>Mail: {props.Mail}</p>

    </section>
    );
}

export default Fiche;