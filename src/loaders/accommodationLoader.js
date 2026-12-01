import accommodations from '../data/accommodations.json';

function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

function accommodationLoader() {
    return {
        accommodations: delay(500).then(() => accommodations),
    };
}

export default accommodationLoader