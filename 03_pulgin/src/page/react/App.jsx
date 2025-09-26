import React from 'react'

export const ReactApp = () => {
  const [count, setCount] = React.useState(0)
  //   React.useEffect(() => {
  //   const socket = new WebSocket(
  //     "ws://8.218.199.96:18981/ws/public?device=1&sign=111111"
  //   );

  //   socket.onopen = () => {
  //     console.log("[WebSocket] Connected");
  //   };
  //   socket.onclose = () => {
  //     console.log("[WebSocket] Disconnected");
  //   };
  // }, []);
  return (
    <>
    <div>{count}</div>
    <button onClick={() => setCount(count + 1)}>+1</button>
    </>
  )
}
