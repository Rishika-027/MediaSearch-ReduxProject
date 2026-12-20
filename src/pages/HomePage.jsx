import React from 'react'
import SearchBar from '../components/SearchBar'
import ResultGrid from '../components/ResultGrid'

const HomePage = () => {
    return (
        <div className='h-auto w-full bg-(--c2) '>
            <SearchBar />
            <ResultGrid />
        </div>
    )
}

export default HomePage
