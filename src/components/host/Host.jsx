import './host.scss'

function Host({ logement }) {
    const hostName = logement.host.name;
    const nameParts = hostName.split(' ');

    return (
        <div className='host-container'>
            <div className='host-name'>
                <p>{nameParts[0]}</p>
                <p>{nameParts[1]}</p>
            </div>
            <img src={logement.host.picture} alt={hostName} className='host-picture' />
        </div>
    );
}

export default Host;