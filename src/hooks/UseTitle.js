
import { useEffect } from 'react';
const UseTitle = (title) => {
useEffect(()=> {
  document.title = `${title} | e-Cube`
}, [title])
  return (
   null
  )
}

export default UseTitle
