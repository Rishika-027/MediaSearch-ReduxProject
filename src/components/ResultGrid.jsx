import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPhotos } from '../api/MediaApi'
import { setResults, setError, setLoading, pageIncrement, pageDecrement, setReset } from '../redux/features/searchSlice'
import ResultCard from './ResultCard'

const ResultGrid = () => {
    const dispatch = useDispatch();
    const { query, results, loading, error, per_page, page } = useSelector((store) => store.search);

    // const showMoreItems = () => {
    //     dispatch(setPerPage());
    // }

    const PageIncrement = () => {
        dispatch(pageIncrement());
    }

    const PageDecrement = () => {
        dispatch(pageDecrement());
    }


    useEffect(function () {
        const getData = async () => {
            if (!query) return
            try { // without try-catch block, it throws an error
                dispatch(setLoading());
                const resp = await fetchPhotos(query, per_page, page);
                const data = resp.results.map((item) => ({
                    id: item.id,
                    thumbnail: item.urls.small,
                    src: item.links.html,
                    title: item.alt_description
                }));
                dispatch(setResults(data));
            } catch (err) {
                dispatch(setError(err.message));// it throws err msg
            }
        }
        getData();
    }, [query, per_page, page])

    if (loading) return <h1 className='flex w-full h-screen text-4xl font-bold justify-center items-center'>Loading...</h1>
    if (error) return <h1 className='flex w-full h-screen text-4xl font-bold justify-center items-center'>Error</h1>
    return (
        <>
            <div className='flex flex-wrap gap-5 items-center justify-center pt-5 pb-10'>
                {results.map((item, idx) => {
                    return <div key={idx}>
                        <ResultCard item={item} />
                    </div>

                })}

            </div>
            {query ? <div className='flex justify-center gap-10'>
                <button className='rounded-xl cursor-pointer px-4 py-1 active:scale-95 font-serif mb-5' id='save'
                    onClick={() => {
                        PageDecrement();
                    }}
                >
                    ⬅️ Previous
                </button>

                <button className='rounded-xl cursor-pointer px-4 py-1 active:scale-95 font-serif mb-5' id='save'
                    onClick={() => {
                        PageIncrement();
                    }}
                >
                    Next ➡️
                </button>
            </div> : ''}
        </>
    )
}

export default ResultGrid
