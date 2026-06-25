
document.addEventListener("keydown",(event)=>{
    let a = new Audio("./audio/D1.mp3");
    if(event.key=="a"){
        a.play().then(()=>{
            console.log('Played');  
        }) 
        document.querySelector('[data-key="a"]').classList.add("bg-gray-300"); 
    }

    let s = new Audio("./audio/D2.mp3");
    if(event.key=="s"){
        s.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="s"]').classList.add("bg-gray-300");  
    }

    let d = new Audio("./audio/D3.mp3");
    if(event.key=="d"){
        d.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="d"]').classList.add("bg-gray-300");  
    }
    
    let f = new Audio("./audio/D4.mp3");
    if(event.key=="f"){
        f.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="f"]').classList.add("bg-gray-300");  
    }

    let g = new Audio("./audio/D5.mp3");
    if(event.key=="g"){
        g.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="g"]').classList.add("bg-gray-300");  
    }

    let h = new Audio("./audio/D6.mp3");
    if(event.key=="h"){
        h.play().then(()=>{
            console.log('Played');  
        }) 
        document.querySelector('[data-key="h"]').classList.add("bg-gray-300"); 
    }

    let j = new Audio("./audio/B0.mp3");
    if(event.key=="j"){
        j.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="j"]').classList.add("bg-gray-300");  
    }

    let k = new Audio("./audio/B1.mp3");
    if(event.key=="k"){
        k.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="k"]').classList.add("bg-gray-300");  
    }

    let l = new Audio("./audio/B2.mp3");
    if(event.key=="l"){
        l.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="l"]').classList.add("bg-gray-300");  
    }

    let semicolon = new Audio("./audio/B3.mp3");
    if(event.key==";"){
        semicolon.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key=";"]').classList.add("bg-gray-300");  
    }

    let e = new Audio("./audio/B4.mp3");
    if(event.key=="e"){
        e.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="e"]').classList.add("bg-gray-300");  
    }

    let r = new Audio("./audio/B5.mp3");
    if(event.key=="r"){
        r.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="r"]').classList.add("bg-gray-300");  
    }

    let t = new Audio("./audio/B6.mp3");
    if(event.key=="t"){
        t.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="t"]').classList.add("bg-gray-300");  
    }

    let y = new Audio("./audio/B7.mp3");
    if(event.key=="y"){
        y.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="y"]').classList.add("bg-gray-300");  
    }

    let u = new Audio("./audio/A5.mp3");
    if(event.key=="u"){
        u.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="u"]').classList.add("bg-gray-300");  
    }

    let o = new Audio("./audio/A6.mp3");
    if(event.key=="o"){
        o.play().then(()=>{
            console.log('Played');  
        })
        document.querySelector('[data-key="o"]').classList.add("bg-gray-300");  
    }
})

document.addEventListener("keyup",(event)=>{
    document.querySelector(`[data-key="${event.key}"]`).classList.remove("bg-gray-300");  
})

