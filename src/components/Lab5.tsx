import {useState,useEffect,useCallback,useMemo} from 'react'

interface User {
  id:number;
  name:string;
}

export function Lab5() {
  const [user,setUser] = useState<User | null>(null)
  const [count,setCount] = useState<number>(1)

  const fetchUser = async():Promise<User> => {
    return new Promise(res => setTimeout(() => {
        res({id:1,name:'Alice'})
      }, 1000));
    }

  useEffect(() => {
    let isMounted = true;

    const loadUser = async() => {
      const data = await fetchUser();
      if (isMounted) {
        setUser(data);
      }
    }
    
    loadUser().catch(console.error)

    return () => {
      isMounted = false;
    }
  },[])

  const welcomeMessage = useMemo<string>(() => {
    return user ? `Welcome, ${user.name}` : "Loading..."
  },[user])

  const handleClick = useCallback(():void => {
    if (user) {
      console.log(`Click by ${user.name}`)
    } else {
      console.log("Click by guest...")
    }
  },[])

  const doubleCount = useMemo<number>(() => {
    return count * 2;
  },[count])

  const formatUser = useCallback((user:User):string => {
    return `ID: ${user.id}, Name: ${user.name}`
  },[user])

  return (
    <div>
      <h3>{welcomeMessage}</h3>
      <button onClick={handleClick} >Click me!!!</button>

      <h3>Counter</h3>
      <p>Count: {count}</p>
      <p>Double: {doubleCount}</p>
      <button onClick={() => setCount((x) => x+1)} >Increase</button>
      <h3>User Info</h3>
      {user ? <p>{formatUser(user)}</p> : <p>There is no user</p>}
    </div>
  )
}