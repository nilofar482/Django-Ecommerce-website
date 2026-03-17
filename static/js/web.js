const { createElement } = require("react")


function navpop(){
    let repeat=document.querySelector('.navpop')
    if (repeat){
    repeat.remove()
    }
    else{
    let navpop=document.createElement('div')
    navpop.setAttribute('class','navpop')
    document.getElementsByTagName('body')[0].appendChild(navpop)

    let loginu=document.createElement('a')
    navpop.appendChild(loginu)
    loginu.setAttribute('href','')
    loginu.innerHTML='login'

    let home=document.createElement('a')
    navpop.appendChild(home)
    home.setAttribute('href','')
    home.innerHTML='home'

    let shop=document.createElement('a')
    navpop.appendChild(shop)
    shop.setAttribute('href','')
    shop.innerHTML='Shop'

    let select=document.createElement('select')
    shop.appendChild(select)
    let option=document.createElement('option')
    select.appendChild(option)
    option.innerHTML=''

    let blog=document.createElement('a')
    navpop.appendChild(blog)
    blog.setAttribute('href','')
    blog.innerHTML='Blog'

    let pages=document.createElement('a')
    navpop.appendChild(pages)
    pages.setAttribute('href','')
    pages.innerHTML='Pages'

    let contact=document.createElement('a')
    navpop.appendChild(contact)
    contact.setAttribute('src','')
    blog.innerHTML='Contact'
}
}

function fun1(){
    let a=document.getElementById('loved1')
    a.style.display='flex'

    let b=document.getElementById('loved2')
    b.style.display='none'

    let c=document.getElementById('loved3')
    c.style.display='none'

}

function fun2(){
    let a=document.getElementById('loved1')
    a.style.display='none'
    
    let b=document.getElementById('loved2')
    b.style.display='flex'
    
    let c=document.getElementById('loved3')
    c.style.display='none'    
    
}

function fun3(){

    let a=document.getElementById('loved1')
    a.style.display='none'

    let b=document.getElementById('loved2')
    b.style.display='none'
    
    let c=document.getElementById('loved3')
    c.style.display='flex' 
}

// msg popup

function close(){
    document.getElementById('popup').style.display='none'
}

// order cheyyumbo address box varan

function placeorder(){
    let a=document.getElementById('cartbody')
    a.style.display='none'

    let b=document.getElementById('cartbody2')
    b.style.display='block'

}

function filter() {
    let main = document.createElement('div')
    main.setAttribute('class','filter_main')
    document.body.appendChild(main)

    let close = document.createElement('a')
    close.setAttribute('class','close')
    close.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" class="bi bi-x" viewBox="0 0 16 16">
            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
        </svg>
    `
    close.onclick = function() { 
        main.remove()
    }
    main.appendChild(close)

    let mainsub = document.createElement('div')
    mainsub.setAttribute('class','mainsub')
    main.appendChild(mainsub)

    let flex=document.createElement('div')
    flex.setAttribute('class','flex')
    mainsub.appendChild(flex)

    let cat = document.createElement('p')
    cat.setAttribute('class','filter_p')
    cat.textContent = 'Select by category'
    flex.appendChild(cat)

    let drop = document.createElement('button')
    drop.setAttribute('class','dropcat')
    drop.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-down-fill" viewBox="0 0 16 16">
            <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
        </svg>
    `;
    flex.appendChild(drop)

    let catmain=document.createElement('div')
    catmain.setAttribute('class','catmain')
    mainsub.appendChild(catmain)

    drop.onclick = function() {
        let repeat = main.querySelector('.item_main');
        if (repeat) {
            repeat.remove(); 
        }
        else{


        let itemmain = document.createElement('div')
        itemmain.setAttribute('class','item_main')
        catmain.appendChild(itemmain)

        let totebtn = document.createElement('button')
        totebtn.setAttribute('class','cat_block')
        totebtn.innerHTML = 'Tote Bags'
        itemmain.appendChild(totebtn)

        totebtn.onclick = function() {
            let form = document.createElement('form')
            form.setAttribute('method','get')

            let input = document.createElement('input')
            input.setAttribute('name','items')
            input.setAttribute('value','tote')
            form.appendChild(input)
            document.body.appendChild(form)
            form.submit()
        }

        let shoulderBtn = document.createElement('button')
        shoulderBtn.setAttribute('class','cat_block')
        shoulderBtn.innerHTML = 'Shoulder bags'
        itemmain.appendChild(shoulderBtn)

        shoulderBtn.onclick = function() {
            let form = document.createElement('form')
            form.setAttribute('method','get')

            let input = document.createElement('input')
            input.setAttribute('name','items')
            input.setAttribute('value','shoulder')
            form.appendChild(input)

            document.body.appendChild(form)
            form.submit()
        }

        let miniBtn = document.createElement('button')
        miniBtn.setAttribute('class','cat_block')
        miniBtn.innerHTML = 'Mini bags'
        itemmain.appendChild(miniBtn)

        miniBtn.onclick = function() {
            let form = document.createElement('form')
            form.setAttribute('method','get')

            let input = document.createElement('input')
            input.setAttribute('name','items')
            input.setAttribute('value','mini')
            form.appendChild(input)

            document.body.appendChild(form)
            form.submit()
        }
    }
}

    let mainsub2=document.createElement('div')
    mainsub2.setAttribute('class','mainsub')
    main.appendChild(mainsub2)

    let flex2=document.createElement('div')
    flex2.setAttribute('class','flex')
    mainsub2.appendChild(flex2)

    let cat2 = document.createElement('p')
    cat2.className = 'filter_p'
    cat2.textContent = 'Select by price range'
    flex2.appendChild(cat2)

    let drop2= document.createElement('button')
    drop2.setAttribute('class','dropcat')
    drop2.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-down-fill" viewBox="0 0 16 16">
            <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
        </svg>
    `;
    flex2.appendChild(drop2)

    let catmain2=document.createElement('div')
    catmain2.setAttribute('class','catmain2')
    mainsub2.appendChild(catmain2)

    drop2.onclick=function(){
        let repeat = catmain2.querySelector('.item_main2')
        if (repeat) {
            repeat.remove()
        }
        else{
            let itemmain2 = document.createElement('div')
            itemmain2.className = 'item_main2'
            catmain2.appendChild(itemmain2)

            let pricebtn = document.createElement('button')
            pricebtn.setAttribute('class','cat_block')
            pricebtn.innerHTML = 'under 1000'
            itemmain2.appendChild(pricebtn)

            pricebtn.onclick = function() {
            let form = document.createElement('form')
            form.setAttribute('method','get')

            let input = document.createElement('input')
            input.setAttribute('name','prices')
            input.setAttribute('value','1000')
            form.appendChild(input)

            document.body.appendChild(form)
            form.submit()
        }

            let pricebtn2 = document.createElement('button')
            pricebtn2.setAttribute('class','cat_block')
            pricebtn2.innerHTML = 'under 1500'
            itemmain2.appendChild(pricebtn2)

            pricebtn2.onclick = function() {
            let form = document.createElement('form')
            form.setAttribute('method','get')

            let input = document.createElement('input')
            input.setAttribute('name','prices')
            input.setAttribute('value','1500')
            form.appendChild(input)

            document.body.appendChild(form)
            form.submit()
        }

            let pricebtn3 = document.createElement('button')
            pricebtn3.setAttribute('class','cat_block')
            pricebtn3.innerHTML = 'under 2000'
            itemmain2.appendChild(pricebtn3)

            pricebtn3.onclick = function() {
            let form = document.createElement('form')
            form.setAttribute('method','get')

            let input = document.createElement('input')
            input.setAttribute('name','prices')
            input.setAttribute('value','2000')
            form.appendChild(input)

            document.body.appendChild(form)
            form.submit()
        }

        }
        

}
    let maincheckbox=document.createElement('div')
    main.appendChild(maincheckbox)    

    let checkform=document.createElement('form')
    checkform.setAttribute('method','get')
    maincheckbox.appendChild(checkform)

    let mainsub3=document.createElement('div')
    mainsub3.setAttribute('class','mainsub')
    checkform.appendChild(mainsub3)

    let flex3=document.createElement('div')
    flex3.setAttribute('class','flex3')
    mainsub3.appendChild(flex3)

    let cat3 = document.createElement('p')
    cat3.setAttribute('class','filter_p')
    cat3.textContent = 'Select your choice'
    flex3.appendChild(cat3)

    let cat4=document.createElement('p')
    cat4.setAttribute('class','filter_pp')
    cat4.textContent='By price'
    mainsub3.appendChild(cat4)

    let headcheck=document.createElement('div')
    headcheck.setAttribute('class','headcheck')
    mainsub3.appendChild(headcheck)


    let maincheck=document.createElement('div')
    headcheck.appendChild(maincheck)
    maincheck.setAttribute('class','maincheck')
    maincheck.textContent='under 500'
    let check=document.createElement('input')
    check.setAttribute('type','checkbox')
    check.setAttribute('name','pricecheck')
    check.setAttribute('value','500')
    maincheck.appendChild(check)

    let maincheck2=document.createElement('div')
    headcheck.appendChild(maincheck2)
    maincheck2.setAttribute('class','maincheck')
    maincheck2.textContent='under 1000'
    let check2=document.createElement('input')
    check2.setAttribute('type','checkbox')
    check2.setAttribute('name','pricecheck')
    check2.setAttribute('value','1000')
    maincheck2.appendChild(check2)

    let maincheck3=document.createElement('div')
    headcheck.appendChild(maincheck3)
    maincheck3.setAttribute('class','maincheck')
    maincheck3.textContent='under 1500'
    let check3=document.createElement('input')
    check3.setAttribute('type','checkbox')
    check3.setAttribute('name','pricecheck')
    check3.setAttribute('value','1500')
    maincheck3.appendChild(check3)

    let maincheck4=document.createElement('div')
    headcheck.appendChild(maincheck4)
    maincheck4.setAttribute('class','maincheck')
    maincheck4.textContent='under 2000'
    let check4=document.createElement('input')
    check4.setAttribute('type','checkbox')
    check4.setAttribute('name','pricecheck')
    check4.setAttribute('value','2000')
    maincheck4.appendChild(check4)

    let mainsub5=document.createElement('div')
    mainsub5.setAttribute('class','mainsub')
    checkform.appendChild(mainsub5);

    let flex5=document.createElement('div')
    flex3.setAttribute('class','flex3')
    mainsub5.appendChild(flex5)

    let cat5=document.createElement('p')
    cat5.setAttribute('class','filter_pp')
    cat5.textContent='By category'
    mainsub5.appendChild(cat5)

    let headcheck2=document.createElement('div')
    headcheck2.setAttribute('class','headcheck')
    mainsub5.appendChild(headcheck2)

    let maincheck5=document.createElement('div')
    headcheck2.appendChild(maincheck5)
    maincheck5.setAttribute('class','maincheck')
    maincheck5.textContent='tote'
    let check5=document.createElement('input')
    check5.setAttribute('type','checkbox')
    check5.setAttribute('name','catcheck')
    check5.setAttribute('value','tote')
    maincheck5.appendChild(check5)

    let maincheck6=document.createElement('div')
    headcheck2.appendChild(maincheck6)
    maincheck6.setAttribute('class','maincheck')
    maincheck6.textContent='shoulder'
    let check6=document.createElement('input')
    check6.setAttribute('type','checkbox')
    check6.setAttribute('name','catcheck')
    check6.setAttribute('value','shoulder')
    maincheck6.appendChild(check6)

    let maincheck7=document.createElement('div')
    headcheck2.appendChild(maincheck7)
    maincheck7.setAttribute('class','maincheck')
    maincheck7.textContent='mini'
    let check7=document.createElement('input')
    check7.setAttribute('type','checkbox')
    check7.setAttribute('name','catcheck')
    check7.setAttribute('value','mini')
    maincheck7.appendChild(check7)

    let checkbtn=document.createElement('button')
    checkbtn.setAttribute('class','checkbtn')
    checkbtn.setAttribute('type','submit')
    checkbtn.textContent='Done'
    checkform.appendChild(checkbtn)

}


