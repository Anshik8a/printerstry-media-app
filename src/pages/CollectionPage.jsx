import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {
  const collection = useSelector(state => state.collection.items)
  const dispatch= useDispatch()
  const clearAll = ()=>{
    dispatch(clearCollection())
  }
  return (
    <div className='overflow-auto px-14 py-5 bg-gray-950'>
      {
        collection.length>0?<div className='flex justify-between '>
        <h2 className='text-2xl font-medium'> Your Collection</h2>
        <button onClick={()=>{
          clearAll()
        }} className='active:scale-90 transition cursor-pointer bg-red-600 px-8 py-3 text-xl font-medium rounded'>Clear Collection</button>
        </div>: <h2 className='text-5xl py-10 text-gray-300 text-center font-medium'>Collection is Empty</h2>
      }
      <div className="flex flex-wrap gap-5 overflow-auto px-5 justify-center pb-5 bg-gray-950 pt-5">
      {
        collection.map((item,idx)=>{
          return <div key={idx}>
            <CollectionCard item={item}/>
          </div>
        })
      }
      </div>
    </div>
  )
}

export default CollectionPage