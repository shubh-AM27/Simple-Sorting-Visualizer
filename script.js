let array=[]

function sleep(ms){
return new Promise(resolve=>setTimeout(resolve,ms))
}

function createArray(){

const input=document.getElementById("arrayInput").value

array=input.split(",").map(Number)

const container=document.getElementById("array-container")
container.innerHTML=""

const maxValue=Math.max(...array)

const containerWidth = container.clientWidth
const barWidth = Math.max(5, (containerWidth / array.length) - 4)

array.forEach(value=>{

let bar=document.createElement("div")

bar.classList.add("bar")

let height=(value/maxValue)*300

bar.style.height=height+"px"
bar.style.width=barWidth+"px"

bar.innerText=value

container.appendChild(bar)

})

}

function updateBars(){

const bars=document.querySelectorAll(".bar")

const maxValue=Math.max(...array)

bars.forEach((bar,i)=>{

let height=(array[i]/maxValue)*300

bar.style.height=height+"px"
bar.innerText=array[i]

})

}

function clearColors(){

document.querySelectorAll(".bar").forEach(bar=>{
bar.classList.remove("active")
})
}

async function startSort(){

const algo=document.getElementById("algorithm").value

if(algo==="bubble") await bubbleSort()
if(algo==="selection") await selectionSort()
if(algo==="insertion") await insertionSort()
if(algo==="quick") await quickSort(0,array.length-1)
if(algo==="merge") await mergeSort(0,array.length-1)

markSorted()

}

function markSorted(){

document.querySelectorAll(".bar").forEach(bar=>{
bar.classList.add("sorted")
})
}

async function bubbleSort(){

let bars=document.querySelectorAll(".bar")

for(let i=0;i<array.length;i++){

for(let j=0;j<array.length-i-1;j++){

bars[j].classList.add("active")
bars[j+1].classList.add("active")

await sleep(200)

if(array[j]>array[j+1]){

[array[j],array[j+1]]=[array[j+1],array[j]]

updateBars()

}

clearColors()

}

bars[array.length-i-1].classList.add("sorted")

}

}

async function selectionSort(){

let bars=document.querySelectorAll(".bar")

for(let i=0;i<array.length;i++){

let min=i

bars[min].classList.add("active")

for(let j=i+1;j<array.length;j++){

bars[j].classList.add("active")

await sleep(200)

if(array[j]<array[min]){

bars[min].classList.remove("active")

min=j

bars[min].classList.add("active")

}

bars[j].classList.remove("active")

}

[array[i],array[min]]=[array[min],array[i]]

updateBars()

bars[i].classList.add("sorted")

}

}

async function insertionSort(){

let bars=document.querySelectorAll(".bar")

for(let i=1;i<array.length;i++){

let key=array[i]
let j=i-1

bars[i].classList.add("active")

await sleep(200)

while(j>=0 && array[j]>key){

array[j+1]=array[j]

j--

updateBars()

await sleep(200)

}

array[j+1]=key

updateBars()

bars[i].classList.remove("active")

}

}

async function partition(low,high){

let pivot=array[high]

let i=low-1

let bars=document.querySelectorAll(".bar")

bars[high].classList.add("active")

for(let j=low;j<high;j++){

bars[j].classList.add("active")

await sleep(200)

if(array[j]<pivot){

i++

[array[i],array[j]]=[array[j],array[i]]

updateBars()

}

bars[j].classList.remove("active")

}

[array[i+1],array[high]]=[array[high],array[i+1]]

updateBars()

bars[high].classList.remove("active")

return i+1

}

async function quickSort(low,high){

if(low<high){

let pi=await partition(low,high)

await quickSort(low,pi-1)
await quickSort(pi+1,high)

}

}

async function merge(low,mid,high){

let left=array.slice(low,mid+1)
let right=array.slice(mid+1,high+1)

let i=0,j=0,k=low

while(i<left.length && j<right.length){

if(left[i]<=right[j]){
array[k]=left[i]
i++
}else{
array[k]=right[j]
j++
}

k++

updateBars()

await sleep(200)

}

while(i<left.length){
array[k]=left[i]
i++
k++
updateBars()
await sleep(200)
}

while(j<right.length){
array[k]=right[j]
j++
k++
updateBars()
await sleep(200)
}

}

async function mergeSort(low,high){

if(low>=high) return

let mid=Math.floor((low+high)/2)

await mergeSort(low,mid)
await mergeSort(mid+1,high)

await merge(low,mid,high)

}
