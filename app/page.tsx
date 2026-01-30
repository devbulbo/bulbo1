
import Fiche from '../component/Fiche'
import Photo from '../component/photo'
import Matiere from '../component/Matiere' 
import Formulaire  from '../component/Formulaire'
import Name from '../component/Name'

const App = () => {
  let nom = "GAN"
  const x =2
  
  return (
    <section id="section">
      <Photo />
      <Fiche Nom="Kaki" Prenom="Mangue" Genre="Masculin" Fonction="Politicien" Nationalite="Ivoirienne" Mail="Bulbo.gansbeogo@univ-ouaga.bf"/>
      <Matiere cours={["PPACI","FPI","API","BULBO"]} />
      
      <Formulaire />
    </section> 
  );
};

export default App; 
