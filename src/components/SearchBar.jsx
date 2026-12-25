import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setQuery, setReset } from '../redux/features/searchSlice';

const SearchBar = () => {

  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    dispatch(setReset());
    
  }

  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e);
      }} className='flex p-5 gap-5 justify-center'>
        <input
          onChange={(e) => {
            setText(e.target.value)
          }}
          value={text}
          required type="text"
          placeholder="Search anything..."
          className=' w-3/4 border-3 border-(--c1) px-4 py-3 rounded-2xl outline-none text-xl text-(--c1) font-serif' />
        <button className='border-3 px-7 py-2 text-2xl font-semibold rounded-2xl outline-none cursor-pointer active:scale-93 border-(--c1) text-(--c1) font-serif'>Search</button>

      </form>

    </div>
  )
}

export default SearchBar
