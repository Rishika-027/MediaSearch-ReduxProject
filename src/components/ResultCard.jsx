import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addCollection, addedToast, alreadyExistedToast } from '../redux/features/collectionSlice';

const ResultCard = ({ item }) => {

    const dispatch = useDispatch();

    const collectionItems = useSelector((state) => state.collection.items);
    const addToCollection = (item) => {

        const alreadyExisted = collectionItems.find(
            existedItem => existedItem.id == item.id
        )

        if (alreadyExisted) {
            dispatch(alreadyExistedToast());
        } else {
            dispatch(addCollection(item));
            dispatch(addedToast());
        }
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
                        addToCollection(item);
                    }}
                    className='rounded-xl cursor-pointer px-4 py-1 active:scale-95 font-serif' id='save'>
                    Save
                </button>
            </div>
        </div >
    )
}

export default ResultCard
