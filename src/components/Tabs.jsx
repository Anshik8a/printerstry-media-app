import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
    const tabs = ['photos','videos','gif']
    const dispatch = useDispatch()
    const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className='flex gap-5 py-10 px-10 justify-center'>
        {
            tabs.map(function(element,index){
                return (
                <button className={`${activeTab==element?'bg-green-400':'bg-grey-500'} cursor-pointer active:scale-90 bg-gray-600 px-5 py-2 rounded uppercase transition`} 
                key={index} onClick={()=>{
                    dispatch(setActiveTab(element))
                }}>
                    {element}
                </button>
                )
            })
        }
    </div>
  )
}

export default Tabs