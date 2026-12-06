import './Host.scss'

function Host({ accommodation }) {
    const hostName = accommodation.host.name;
    const nameParts = hostName.split(' ');

    return (
        <div className='host-container'>
            <div className='host-name'>
                <p>{nameParts[0]}</p>
                <p>{nameParts[1]}</p>
            </div>
            <img src={accommodation.host.picture} alt={hostName} className='host-picture' />
        </div>
    );
}

export default Host;