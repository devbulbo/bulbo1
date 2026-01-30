 "use client"

import Alerte from './Alerte';
import { useState } from 'react';
const Formulaire = () => {
    const [email, setEmail] = useState('');

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    return (
        <section >
            

            <form >
                <fieldset>
                    <legend>NewsLetter</legend>
                    <label>email:</label>
                    <input type="text" name="email" value={email} onChange={handleEmailChange} placeholder="Entrez votre email" autocomplete="on" required
                        autofocus
                        
                    /><br/>
                    <Alerte email={email} />
                </fieldset>
            </form>
        </section>
    );
}
export default Formulaire;