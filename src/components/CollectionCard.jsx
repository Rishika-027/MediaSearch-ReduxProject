import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice';

const CollectionCard = ({ item }) => {

    const dispatch = useDispatch();

    const removeFromCollection = (item) => {
        dispatch(removeCollection(item));
        dispatch(removeToast());
    }
    return (
        <div className='w-80 h-80 rounded-4xl text-black shadow-2xl shadow-[rgb(18, 59, 54)] sixe-80 relative'>
            <a target='_blank' href={item.src}>
                <img src={item.thumbnail} className="w-80 h-80 rounded-4xl object-cover mb-2 shadow-lg " />
            </a>

            <div className='flex items-center justify-between w-full absolute bottom-0 rounded-b-4xl p-5' id='text'>
                <h2 className=' text-white font-bold text-[15px] capitalize' >{item.title}</h2>
                <button
                    onClick={() => {
                        removeFromCollection(item);
                        console.log("Removed");
                    }}
                    className='rounded-xl cursor-pointer px-4 py-1 active:scale-95 font-medium font-serif' id='save'>
                    Remove
                </button>
            </div>
        </div >
    )
}

export default CollectionCard
