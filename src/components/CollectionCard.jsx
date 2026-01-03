import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, removeCollection, clearCollection, addedToast, removeToast } from '../redux/features/collectionSlice'

const CollectionCard = ({ item }) => {
const dispatch = useDispatch()

const removeFromCollection =(item)=>{
    dispatch(removeCollection(item.id))
    dispatch( removeToast())
}
  return (
    <div className="relative w-64 h-64 bg-white overflow-hidden rounded-md overflow-hidden">
        <a target='_blank' className='h-full' href={item.url}>
        {item.type === 'photo' && (
            <img
            className="w-full h-full object-cover"
            src={item.src}
            alt={item.title}
            loading="lazy"
            />
        )}

        {item.type === 'video' && (
            <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            src={item.src}
            />
        )}

        {item.type === 'gif' && (
            <img
            className="w-full h-full object-cover"
            src={item.src}
            alt={item.title}
            />
        )}
        </a>

        <div id='bottom' className='flex gap-4 justify-between items-center h-[30%] w-full px-2 py-5 absolute bottom-0 text-white'><h3 className='text-xs font-semibold capitalize line-clamp-2'>{item.title}</h3>
        <button onClick={()=>{
            removeFromCollection(item)
        }}
        className='bg-indigo-600 text-white rounded px-3 py-1 font-medium cursor-pointer active:scale-95'>Remove</button>
        </div> 
    </div>
  )
}
export default CollectionCard
