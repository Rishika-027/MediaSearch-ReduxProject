import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard';
import { clearCollection } from '../redux/features/collectionSlice';

const CollectionPage = () => {

    const dispatch = useDispatch();

    const ClearAllCollection = () => {
        dispatch(clearCollection());
    }

    const collection = useSelector(state => state.collection.items);
    return (
        <div className='flex flex-wrap gap-5 items-center justify-start px-5 pt-5 pb-10 h-auto  bg-(--c2) relative'>
            <button
                onClick={() => {
                    ClearAllCollection();
                }}
                className='border-3 px-3 text-xl font-semibold rounded-2xl outline-none cursor-pointer active:scale-93 border-(--c1) text-(--c1) font-serif fixed z-50 top-6.5 right-62'>
                Clear all
            </button>
            {collection.map((item, idx) => {
                return <div key={idx}>
                    <CollectionCard item={item} />
                </div>
            })}
        </div>
    )
}

export default CollectionPage
