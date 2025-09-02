// button click******************************************
document.getElementById("button1").addEventListener("click",function (e){
    e.preventDefault()
    const count = parseInt( document.getElementById("button1").value)
    const copyCount = parseInt(document.getElementById("copy").value)
    const totalCopyCount = count + copyCount
    document.getElementById("copy").innerText = totalCopyCount
})
document.getElementById("button2").addEventListener("click",function (e){
    e.preventDefault()
    const count = parseInt( document.getElementById("button2").value)
    const coinCount = parseInt(document.getElementById("coin").value)
    const totalCoinCount = coinCount - count
    document.getElementById("coin").innerText = totalCoinCount
})
document.getElementById("heart-card").addEventListener("click",function(e){
    e.preventDefault
    document.getElementById("heart-card").innerText = 1
    const count = parseInt( document.getElementById("heart-card").value)
    const heartCount = parseInt(document.getElementById("heart").value)
    const totalHeartCount = count + heartCount
    document.getElementById("heart").innerText = totalHeartCount
})
