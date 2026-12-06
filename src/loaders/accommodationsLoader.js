import { redirect } from 'react-router-dom';

function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

function accommodationsLoader() {
    const response = fetch('/data/accommodations.json');
    const accommodations = response.then((res) => {

        if (!res.ok) {
            throw new Error('Failed to fetch accommodations data');
        }
        return res.json();
    });

    return {
        accommodations: delay(1500).then(() => accommodations),
    };
}

async function accommodationLoader({ params }) {

    try {
        const response = await fetch('/data/accommodations.json');

        if (!response.ok) {
            return redirect('/not-found');
        }

        const accommodations = await response.json();
        const accommodation = accommodations.find((accommodation) => accommodation.id === params.id);

        if (!accommodation) {
            return redirect('/not-found');
        }

        return {
            accommodation,
        };

    } catch (error) {
        console.error('Error fetching accommodations:', error);
        return redirect('/not-found');
    }
}

export { accommodationsLoader, accommodationLoader };