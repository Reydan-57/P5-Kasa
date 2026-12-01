import logements from '../data/logements.json';

function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

function logementLoader() {
    return {
        logements: delay(500).then(() => logements),
    };
}

export default logementLoader