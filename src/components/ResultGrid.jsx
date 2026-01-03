import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchPhotos, fetchVideos, fetchGIF } from '../api/mediaApi'
import { setQuery, setLoading, setError, setResults } from '../redux/features/searchSlice'
import ResultCard from './ResultCard'


const ResultGrid = () => {
  const {query,activeTab,results,loading,error} = useSelector((store)=>store.search) 
  const dispatch = useDispatch()
  useEffect(function () {
    if(!query) return
      const getData = async ()=>{
       try {
        dispatch(setLoading())
          let data = []
          if(activeTab == 'photos'){ 
            let response = await fetchPhotos(query)
            data = response.results.map((item)=>({
              id: item.id,
              title: item.alt_description,
              type:'photo',
              thumbnail: item.urls.small,
              src: item.urls.full,
              url: item.links.html
            })) 
          } 
          if(activeTab == 'videos'){ 
            let response = await fetchVideos(query)
            data = response.videos.map((item)=>({
              id: item.id,
              title: item.user.name || 'video',
              type:'video',
              thumbnail: item.image,
              src: item.video_files[0].link,
              url: item.url
            })) 
          } 
          if(activeTab == 'gif'){ 
            let response = await fetchGIF(query) 
            data = response.data.results.map((item)=>({
              id: item.id,
              title: item.content_description || item.title,
              type:'gif',
              thumbnail: item.media_formats.tinygif.url,
              src: item.media_formats.gif.url,
              url: item.url
            }))
          }
          dispatch(setResults(data))
       }
       catch (err) {
        dispatch(setError(err.message))
       }
    }
    getData()
  }, [query, activeTab,dispatch])

  if(error) return <h1>Error</h1>
  if(loading) return <h1>loading...</h1>
   
    

  return (
    <div className="flex flex-wrap gap-5 overflow-auto px-5 justify-center pb-5 bg-gray-950">
        {results.map((item,idx)=>{
          return <div key={idx}>
            <ResultCard item={item}/>
          </div>
        })}
      
    </div>
  )
}

export default ResultGrid