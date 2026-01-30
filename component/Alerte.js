const Alerte = ({email}) => {
    const handleClick = () => {
        alert(email);
    };
    return (
        <button onClick={handleClick}>ok valider</button>
    );
}
export default Alerte;
