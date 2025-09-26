import { defineComponent, nextTick, ref } from 'vue'
const Hello = function(props) {
    const count = ref(0)
    const add = () => {
        count.value = count.value+ 1
        nextTick(() => {
            console.log(count.value);
            
        })
        
}
return ()=>  <>
      {/* ✅ 正确：直接访问 props.num */}
      <span>{ props.num }</span>

      {/* count.value 会被自动解包 */}
      <span>I'm { count.value }</span>
      <span>Fragment</span>

      {/* ✅ 正确：给 onClick 传递一个函数 */}
      <button onClick={add}> +1</button>
    </>
}
export default defineComponent({
    setup:Hello
})