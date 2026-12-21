(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={greeting:[`We've shared so many moments, made so many memories, and experienced so many little things together. And somewhere along the way, what we had became something even more special.`,`We've spent this year together, and for five of those months, I've had the privilege of calling you mine.`,`So, before this year comes to an end, let's take a little step back and look at everything we've shared.`],foods:[{name:`MACARONS`,text:`Soo goood, even remembered our first couple attempts lmao`,image:`photos/food1.jpg`},{name:`MOZZARELLA BRICKS`,text:`HOLY MOLY WORTH THE WAIT AND SO FULLL AND GOOD`,image:`photos/food2.JPG`},{name:`OMU RICE`,text:`We've both been wanting to go here for some time and it's so worthh`,image:`photos/food3.JPG`}],catMessage:`MORE THAN A HUNDRED CATS`,cats:`photos/cat1.jpg,photos/cat2.jpg,photos/cat3.jpg,photos/cat4.jpg,photos/cat5.jpg,photos/cat6.jpg,photos/cat7.jpg,photos/cat8.jpg,photos/cat9.jpg,photos/cat10.jpg,photos/cat11.jpg,photos/cat12.jpg,photos/cat13.jpg,photos/cat14.jpg,photos/cat15.jpg,photos/cat16.jpg,photos/cat17.jpg,photos/cat18.jpg,photos/cat19.jpg,photos/cat20.jpg,photos/cat21.jpg,photos/cat22.jpg,photos/cat23.jpg,photos/cat24.jpg,photos/cat25.jpg,photos/cat26.jpg,photos/cat27.jpg,photos/cat28.jpg,photos/cat29.jpg,photos/cat30.jpg,photos/cat31.jpg,photos/cat32.jpg,photos/cat33.jpg,photos/cat34.jpg,photos/cat35.jpg,photos/cat36.jpg,photos/cat37.jpg,photos/cat38.jpg,photos/cat39.jpg,photos/cat40.jpg,photos/cat41.jpg,photos/cat42.jpg,photos/cat43.jpg,photos/cat44.jpg`.split(`,`),movies:[{name:`La La Land`,text:`Welcome to Seb's`,image:`photos/lalaland.jpg`},{name:`Project Hail Mary`,text:`AMAZE AMAZE AMAZE`,image:`photos/hailmary.jpg`},{name:`The Notebook`,text:`I still remember that day`,image:`photos/notebook.jpg`}],smileStart:1e6,futureSmileStart:1e6,letter:[`you have made me smile more times than I can count.`,`You have filled my life with so much care, love, and joy, and I hope to do the same for you, and more.`,`Spending this entire year with you has been a blessing.`,`And I can't wait to spend more amazing years to come with you.`],music:Object.fromEntries([`greeting`,`memories`,`nicknames`,`food`,`cats`,`movies`,`promises`,`smiles`,`letter`,`ending`].map(e=>[e,`audio/${e}.mp3`]))},t=(e,t)=>`<figure class="photo"><span>${t}</span>${e?`<img src="${e}" alt="" onerror="this.remove()">`:``}</figure>`,n=(e,n,r)=>`<ol class="cards ${n}">${e.map((e,i)=>`<li>${t(e.image,`[ADD_${r}_${i+1}_IMAGE]`)}<h2>${n===`ranked`?`<b>${i+1}</b> `:``}${e.name}</h2><p>${e.text}</p></li>`).join(``)}</ol>`,r=e=>e.map((e,t)=>`<p class="line" style="--i:${t}">${e}</p>`).join(``),i={id:`greeting`,title:`2026 Wrapped`,subtitle:`This is our`,body:()=>`<div class="prose">${r(e.greeting)}</div>`},a={id:`memories`,title:`A Year of Us and Five Months of Being Each Other's`,subtitle:`We've made so many memories together.`,body:()=>`<ol class="timeline" aria-label="EZKI">${[...`EZKI`].map((e,t)=>`<li style="--i:${t}">${e}</li>`).join(``)}</ol><p>Officially us since July 22.</p>`},o={firstRow:[`Ezekiel`,`Ez`,`Daddy`,`Sexy`,`Baby`,`Babygirl`,`Honey`,`Princess`,`Kitten`,`Beautiful princess with a disorder`,`Good Boy`,`Ryan Gosling`,`Warm`,`Reihen`,`Handsome`,`King`,`Cutie Patootie`,`Cutiepie`,`Prince`,`Princey`,`Sunshine`,`Dear`,`Hun`,`Honey`],secondRow:[`Kirsten`,`Mommy`,`Kitten`,`Kitten Whiskers`,`Princess`,`Rivos`,`Queen`,`Dear`,`Dearest`,`Cutie`,`Cutiepie`,`Cutie Patootie`,`Baby Girl`,`Sweet`,`Sweetheart`,`Honey`,`Love`]};function s(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function c(e){let t=s(e);return[...t,...t].map(e=>`
        <span class="nickname-item">${e}</span>
    `).join(``)}function l(){return`
        <section class="nickname-slide">

            <div class="nickname-heading">
                <h1>We've called each other...</h1>
                <span>And somehow, every name feels special.</span>
            </div>

            <div class="nickname-marquee">

                <div class="slide-navigation">
                    <button id="previous">←</button>
                    <button id="next">→</button>
                </div>
                
                <div class="nickname-track track-forward">
                    ${c(o.firstRow)}
                </div>

                <div class="nickname-track track-backward">
                    ${c(o.secondRow)}
                </div>

            </div>

        </section>
    `}var u=[i,a,{id:`nicknames`,title:`Our Nicknames`,body:l},{id:`food`,title:`A taste of our year`,subtitle:`Some of our favorite things to eat.`,body:()=>n(e.foods,`ranked`,`FOOD`)},{id:`cats`,title:`The cats we've petted`,subtitle:`Tap to reveal how many cats we've petted.`,body:()=>`<button class="pill count">🐾 <output>0</output></button>`,mount(n){let r=[1,3,8,15,30,55,80,101],i=0,a=n.querySelector(`.count`);a.onclick=()=>{a.querySelector(`output`).textContent=r[i++],i<r.length||(a.outerHTML=`<p class="reveal">${e.catMessage}</p><div class="gallery">${[0,1,2].map(n=>{let r=e.cats.map((e,t)=>[e,t]).filter(([,e])=>e%3===n).map(([e,n])=>t(e,`[ADD_CAT_PHOTO_${n+1}]`)).join(``);return`<div class="column"><div>${r}</div><div aria-hidden="true">${r}</div></div>`}).join(``)}</div>`)}}},{id:`movies`,title:`Our memorable movies`,subtitle:`Stories we got to experience together.`,body:()=>n(e.movies,`posters`,`MOVIE`)},{id:`promises`,title:`Expect the following from me`,subtitle:`And this is just the beginning.`,body:()=>`<dl class="counters">${[`Kisses`,`Hugs`,`Compliments`,`I love you's`].map(e=>`<div><dd>0</dd><dt>${e}</dt></div>`).join(``)}</dl>`,mount(e){let t=[...e.querySelectorAll(`dd`)],n=0,r=setInterval(()=>{n+=137,t.forEach((e,t)=>{e.textContent=(n*[25,20,21,24][t]).toLocaleString()})},50);return()=>clearInterval(r)}},{id:`smiles`,title:`All the reasons to smile`,subtitle:`And many more to come.`,body:()=>`<p>Amount of times you've made me smile:</p><p class="big">${e.smileStart.toLocaleString()}</p>
        <p>Amount of times I'll continue to make you smile:</p><p class="big">${e.futureSmileStart.toLocaleString()}</p>`,mount(t){let[n,r]=t.querySelectorAll(`.big`),i=0,a=setInterval(()=>{i+=1,n.textContent=(e.smileStart+i*137).toLocaleString(),r.textContent=(e.futureSmileStart+i*9973).toLocaleString()},50);return()=>clearInterval(a)}},{id:`letter`,title:`To Kirsten`,subtitle:`A little something from my heart.`,body:()=>`<div class="prose letter">${r(e.letter)}</div>`},{id:`ending`,title:`I Love You, Kirsten`,subtitle:`Here's to everything still to come.`,body:()=>`<button class="pill replay">Replay our year</button>`}];function d(e,t,n){window.addEventListener(`keydown`,function(e){e.key===`ArrowLeft`?t():e.key===`ArrowRight`&&n()});let r=null,i=0;e.addEventListener(`touchstart`,e=>{r=e.target.closest(`button`)?null:e.changedTouches[0].screenX,i=e.changedTouches[0].screenY},{passive:!0}),e.addEventListener(`touchend`,e=>{let a=e.changedTouches[0].screenX-r,o=Math.abs(e.changedTouches[0].screenY-i);r===null||Math.abs(a)<50||o>Math.abs(a)||(a<0?n():t())},{passive:!0})}var f=new Audio;f.loop=!0;var p,m=0,h=!1;function g(e,t){clearInterval(p),p=setInterval(()=>{let n=e-m;m=Math.abs(n)<=.05?e:m+Math.sign(n)*.05,f.volume=m,m===e&&(clearInterval(p),t?.())},40)}function _(t){let n=()=>{f.src=e.music[t],m=f.volume=0,f.play().catch(()=>{}),g(.05)};f.paused?n():g(0,n)}function v(){let e=document.createElement(`button`);e.className=`pill music`;let t=()=>{e.textContent=h?`♪ Music off`:`♪ Music on`};e.onclick=()=>{(h=f.muted=!h)||f.play().catch(()=>{}),t()},t(),document.body.append(e)}function y(){let e=document.querySelector(`#app`),t=0,n;function r(){let r=u[t],a=`${t+1} / ${u.length}`,o=r.id===`nicknames`?l():`<section class="slide slide-${r.id}">
                    <div class="slide-content">
                        <p class="slide-subtitle">${r.subtitle}</p>
                        <h1>${r.title}</h1>
                        ${r.body()}
                    </div>
                    <div class="slide-navigation">
                        <button id="previous" aria-label="Previous slide">←</button>
                        <button id="next" aria-label="Next slide">→</button>
                    </div>
                </section>`;n?.(),e.innerHTML=`<div class="presentation">
                <div class="progress-container"><div class="progress-bar"
                    style="width: ${(t+1)/u.length*100}%"></div></div>
                <p class="slide-number">${a}</p>
                ${o}
            </div>`,window.scrollTo(0,0),n=r.mount?.(e);let s=e.querySelector(`#previous`),c=e.querySelector(`#next`);s.disabled=t===0,c.disabled=t===u.length-1,s.addEventListener(`click`,()=>i(t-1)),c.addEventListener(`click`,()=>i(t+1)),e.querySelector(`.replay`)?.addEventListener(`click`,()=>i(0));let d=e.querySelector(`.presentation`);d.getBoundingClientRect(),requestAnimationFrame(()=>d.classList.add(`visible`))}function i(e){e<0||e>=u.length||e===t||(t=e,r(),_(u[e].id))}v(),r(),d(e,()=>i(t-1),()=>i(t+1))}function b(e,t){let n=document.querySelector(`#app`);n.innerHTML=`
        <section class="intro-screen">

            <div class="stars">
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
            </div>

            <div class="intro-content">

                <h1>To my love,</h1>

                <p class="intro-message">
                    It's been quite a year, hasn't it?
                </p>

                <p class="intro-description">
                    Before this year comes to an end,
                    let's take a little look back.
                </p>

                <button class="star-button" aria-label="Begin presentation">
                    ✦
                </button>

            </div>

        </section>
    `;let r=n.querySelector(`.intro-screen`),i=n.querySelector(`.star-button`);i.addEventListener(`click`,()=>{i.disabled=!0,t?.(),r.classList.add(`fade-out`),setTimeout(()=>{r.remove(),e()},1500)})}var x=`https://jdqdlyitglynipzqcwap.supabase.co/functions/v1/photos`;function S(t){let n=e=>t[e]??e;[...e.foods,...e.movies].forEach(e=>{e.image=n(e.image)}),e.cats=e.cats.map(n);for(let t in e.music)e.music[t]=n(e.music[t])}async function C(){[...e.foods,...e.movies].map(e=>e.image).concat(e.cats).filter(Boolean).forEach(e=>{new Image().src=e});for(let[t,n]of Object.entries(e.music))try{let r=await fetch(n);r.ok&&(e.music[t]=URL.createObjectURL(await r.blob()))}catch{}}(function(){let e=document.querySelector(`#app`);e.innerHTML=`<section class="intro-screen"><form class="intro-content">
      <input class="password-line" type="password" aria-label="Password" placeholder="Password" required>
      <button class="star-button" aria-label="Open">✦</button>
      <p class="intro-message" role="alert"></p>
    </form></section>`;let t=e.querySelector(`form`),[n,r]=t.querySelectorAll(`input, button`),i=t.querySelector(`[role="alert"]`);return new Promise(e=>{t.onsubmit=async t=>{t.preventDefault(),r.disabled=!0,i.textContent=`Opening…`;try{let t=await fetch(x,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({password:n.value})});if(!t.ok)throw Error(t.status===401?`Nuh Uhh`:`Something went wrong. Try again.`);S(await t.json()),C(),setTimeout(()=>location.reload(),36e5),e()}catch(e){i.textContent=e instanceof TypeError?`No connection. Try again.`:e.message,r.disabled=!1}}})})().then(()=>b(y,()=>_(`greeting`)));