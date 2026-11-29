import { Await, Link, useLoaderData } from 'react-router-dom';
import Banner from '../components/banner/Banner';
import Card from '../components/card/Card';
import Skeleton from '../components/skeleton/Skeleton';
import { Suspense } from 'react';

function Home() {
    const { logements } = useLoaderData();
    const tableau = Array.from({ length: 6 });
    return (
        <div>
            <Banner
                title="Chez vous, partout et ailleurs"
                className="banner-home"
            />
            <Suspense fallback={
                <div className="card-container">
                    {tableau.map((_, index) => (
                        <Skeleton key={index} />
                    ))}
                </div>}>
                <Await resolve={logements}>
                    {(logementsData) => (
                        <div className="card-container">
                            {logementsData.map((logement) => (
                                <Link className="card-link" key={logement.id} to={`/logement/${logement.id}`}>
                                    <Card logement={logement} />
                                </Link>
                            ))}
                        </div>
                    )}
                </Await>
            </Suspense>
        </div >
    )
}

export default Home