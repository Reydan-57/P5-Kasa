import { Await, Link, useLoaderData } from 'react-router-dom';
import Banner from '../components/banner/Banner';
import Card from '../components/card/Card';
import Skeleton from '../components/skeleton/Skeleton';
import { Suspense } from 'react';

function Home() {
    const { accommodations } = useLoaderData();
    const tableau = Array.from({ length: 8 });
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
                <Await resolve={accommodations}>
                    {(accommodationsData) => (
                        <div className="card-container">
                            {accommodationsData.map((accommodation) => (
                                <Link className="card-link" key={accommodation.id} to={`/accommodation/${accommodation.id}`}>
                                    <Card accommodation={accommodation} />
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